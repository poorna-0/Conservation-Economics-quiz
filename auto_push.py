import subprocess
import os

with open('push_out.txt', 'w') as f:
    try:
        f.write("Starting...\n")
        commands = [
            ["git", "init"],
            ["git", "add", "."],
            ["git", "commit", "-m", "Initial commit"],
            ["git", "branch", "-M", "main"],
            ["git", "remote", "add", "origin", "https://github.com/poorna-0/Conservation-Economics-quiz.git"],
            ["git", "push", "-u", "origin", "main"]
        ]
        for cmd in commands:
            f.write(f"Running: {' '.join(cmd)}\n")
            res = subprocess.run(cmd, capture_output=True, text=True)
            f.write(res.stdout + "\n")
            f.write(res.stderr + "\n")
    except Exception as e:
        f.write(str(e) + "\n")
