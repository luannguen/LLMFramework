PYTHON ?= python3

.PHONY: demo test clean

demo:
	$(PYTHON) lab.py

test:
	$(PYTHON) -m unittest -v test_lab.py

clean:
	rm -rf artifacts __pycache__
