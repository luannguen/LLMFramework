# Demo

The local demo is implemented with Python standard library only.

From this directory:

- Run tests: python -m unittest -v test_lab.py
- Run CLI experiment: python lab.py
- Run browser demo: python web_demo.py, then open http://127.0.0.1:8765

The first run generates train/test CSV files, a compact JSON decision-tree artefact and an evaluation report under artifacts/. The browser demo compares the traditional baseline and mini model on the same input snapshot. All endpoints are local-only and read-only.

The generated labels come from a synthetic teacher policy. Results are evidence of mechanics and learnability against that teacher only—not real cafe performance, cost savings or production readiness.

A GitHub Actions workflow is intended to run the same tests and CLI demo on pushes to the experiment branch and store generated artefacts as a workflow artifact. Workflow execution must be confirmed from GitHub Actions before being treated as CI evidence.
