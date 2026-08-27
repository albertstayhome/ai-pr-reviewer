# AI PR Reviewer

A zero-dependency CLI tool and GitHub Action template that fetches the current PR diff (or local git diff) and uses Gemini to provide a comprehensive code review with security, performance, and style suggestions.

## Support the Developer
Support me on Polar: [https://polar.sh/albertstayhome](https://polar.sh/albertstayhome)

## Usage

### CLI
Ensure you have `GEMINI_API_KEY` set in your environment variables.
Run the tool inside a git repository:
```bash
npx github:albertstayhome/ai-pr-reviewer
```

### GitHub Action
```yaml
name: AI PR Review
on: [pull_request]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0
      - uses: albertstayhome/ai-pr-reviewer@main
        with:
          gemini_api_key: ${{ secrets.GEMINI_API_KEY }}
```
