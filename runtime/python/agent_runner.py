#!/usr/bin/env python3
"""AgentCore runtime glue — delegates FinOps pipeline to Bun/TypeScript."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from pathlib import Path


def repo_root() -> Path:
    return Path(__file__).resolve().parents[2]


def run_monthly_report(client_id: str, dry_run: bool) -> int:
    root = repo_root()
    cmd = ["bun", "test", "src/pipelines/monthly-report.test.ts"]
    if dry_run:
        print(f"[dry-run] would run: {' '.join(cmd)} (CLIENT_ID={client_id})")
        return 0
    env = os.environ.copy()
    env["CLIENT_ID"] = client_id
    result = subprocess.run(cmd, cwd=root, env=env, check=False)
    return result.returncode


def main() -> int:
    parser = argparse.ArgumentParser(description="GriffinLabs FinOps AgentCore runner")
    parser.add_argument("--client-id", default="client-acme")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    return run_monthly_report(args.client_id, args.dry_run)


if __name__ == "__main__":
    sys.exit(main())
