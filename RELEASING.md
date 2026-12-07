# Release checklist

1. Confirm the PyPI project name is available and controlled by the maintainer.
2. Run Python and web tests. Build and check distributions with `python -m build` and `python -m twine check dist/*`.
3. Review the package contents, changelog and version in pyproject.toml.
4. Create a GitHub release/tag v0.1.0 only after checks pass. Include the changelog and mark it as a prerelease while experimental if appropriate.
5. Configure a pending PyPI Trusted Publisher: owner rayyanhafiz, repository lisankit, workflow publish.yml, environment pypi. Restrict the GitHub environment to trusted branches/tags and require approval if available.
6. Manually dispatch the Publish to PyPI workflow from main after confirming the intended release commit and version. Verify the PyPI project and installation in a clean environment.

No API token is required for trusted publishing. Do not claim the package is available before successful publication.
