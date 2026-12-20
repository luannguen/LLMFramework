# Demo

The local demo is implemented in lab.py and uses Python standard library only.

From this directory:

- Run tests: python -m unittest -v test_lab.py
- Run full synthetic experiment: python lab.py

The run generates train/test CSV files, a compact JSON decision-tree artefact and an evaluation report under artifacts/. The generated labels come from a synthetic teacher policy. Results are evidence of mechanics and learnability against that teacher only—not real cafe performance, cost savings or production readiness.

A GitHub Actions workflow runs the same tests and demo on pushes to the experiment branch and stores generated artefacts as a workflow artifact.
