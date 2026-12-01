"""Print Linux IN_ACCESS events for specified files until interrupted.

Start before opening the client session. Events identify files, not readers.
"""
import ctypes
import json
import os
import struct
import sys
from datetime import datetime, timezone
from pathlib import Path

IN_ACCESS = 0x1
EVENT = struct.Struct("iIII")


def observe(paths):
    libc = ctypes.CDLL(None, use_errno=True)
    fd = libc.inotify_init1(os.O_CLOEXEC)
    if fd < 0:
        raise OSError(ctypes.get_errno(), "inotify_init1")
    watches = {}
    try:
        for path in paths:
            watch = libc.inotify_add_watch(fd, os.fsencode(path), IN_ACCESS)
            if watch < 0:
                raise OSError(ctypes.get_errno(), "inotify_add_watch", str(path))
            watches[watch] = str(path)
        print("READY", file=sys.stderr, flush=True)
        while True:
            data = os.read(fd, 65536)
            offset = 0
            while offset < len(data):
                watch, mask, _, size = EVENT.unpack_from(data, offset)
                offset += EVENT.size + size
                if mask & IN_ACCESS and watch in watches:
                    stamp = datetime.now(timezone.utc).isoformat()
                    print(json.dumps([stamp, watches[watch]]), flush=True)
    finally:
        os.close(fd)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Usage: python observe_reads.py FILE [FILE ...]")
    try:
        observe([Path(arg) for arg in sys.argv[1:]])
    except KeyboardInterrupt:
        pass
