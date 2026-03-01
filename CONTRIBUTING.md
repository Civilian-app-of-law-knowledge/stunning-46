# Contributing to Civilian Law of Knowledge

Thank you for your interest in contributing to Civilian Law of Knowledge! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Submitting Changes](#submitting-changes)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

## Code of Conduct

This project is committed to providing a welcoming and inclusive environment for all contributors. We expect all participants to:

- Be respectful and considerate
- Use welcoming and inclusive language
- Accept constructive criticism gracefully
- Focus on what's best for the community
- Show empathy towards others

## How Can I Contribute?

### Types of Contributions

1. **Bug Fixes** - Help fix issues and improve stability
2. **Feature Development** - Add new features that align with project goals
3. **Documentation** - Improve or translate documentation
4. **Legal Content** - Update legal information, resources, or links
5. **Accessibility** - Improve accessibility for users with disabilities
6. **Testing** - Write tests or perform manual testing
7. **Design** - Improve UI/UX design

### Priority Areas

We especially welcome contributions in these areas:

- **Legal Resource Links** - Keeping external links up-to-date
- **State-Specific Information** - Adding or updating state-specific legal information
- **Accessibility Improvements** - Making the app more accessible
- **Multi-language Support** - Translating content to other languages
- **Mobile Optimization** - Improving mobile user experience
- **Test Coverage** - Adding tests for existing features

## Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR-USERNAME/civilian-law-knowledge.git
   cd civilian-law-knowledge
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Set Up Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start Development Server**
   ```bash
   pnpm dev
   ```

5. **Run Tests**
   ```bash
   pnpm test
   ```

## Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow existing code style (ESLint will help)
- Write meaningful variable and function names
- Add JSDoc comments for complex functions
- Keep functions small and focused

### React/React Native

- Use functional components with hooks
- Follow React best practices
- Use proper prop types
- Implement proper error boundaries
- Ensure components are accessible

### Accessibility

**All contributions must meet accessibility standards:**

- Use semantic HTML elements
- Add proper ARIA labels and roles
- Ensure keyboard navigation works
- Test with screen readers
- Maintain proper color contrast
- Use the accessibility utilities in `lib/accessibility.ts`

Example:
```tsx
import { getButtonA11yProps } from '@/lib/accessibility';

<TouchableOpacity
  {...getButtonA11yProps('Submit Form', { hint: 'Submits the current form' })}
  onPress={handleSubmit}
>
  <Text>Submit</Text>
</TouchableOpacity>
```

### Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for meaningful test coverage
- Test accessibility features

Run tests before submitting:
```bash
pnpm test
pnpm check
pnpm lint
```

### Git Commit Messages

- Use clear, descriptive commit messages
- Start with a verb in present tense (e.g., "Add", "Fix", "Update")
- Reference issue numbers when applicable
- Keep first line under 72 characters

Example:
```
Add expungement eligibility calculator

- Implement multi-step quiz
- Add state-specific eligibility rules
- Include results and next steps
- Fixes #123
```

## Submitting Changes

1. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Write clean, well-documented code
   - Follow coding standards
   - Add tests for new features
   - Update documentation as needed

3. **Test Your Changes**
   ```bash
   pnpm test
   pnpm check
   pnpm lint
   pnpm check-links  # If you modified external links
   ```

4. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Your descriptive commit message"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Go to the repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template
   - Submit the pull request

### Pull Request Guidelines

- **Title**: Clear and descriptive
- **Description**: Explain what changes were made and why
- **Testing**: Describe how you tested the changes
- **Screenshots**: Include screenshots for UI changes
- **Checklist**: Complete the PR checklist

Example PR Description:
```markdown
## Description
Added expungement eligibility quiz to help users determine if they qualify for record expungement.

## Changes
- Created multi-step quiz component
- Added state-specific eligibility rules
- Implemented results page with next steps
- Added accessibility labels throughout

## Testing
- [x] Tested on iOS simulator
- [x] Tested on Android emulator
- [x] Tested on web browser
- [x] Verified accessibility with VoiceOver
- [x] All tests pass

## Screenshots
[Include screenshots here]
```

## Reporting Bugs

### Before Reporting

- Check if the bug has already been reported
- Verify it's actually a bug and not expected behavior
- Collect relevant information (device, OS, app version)

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - Device: [e.g., iPhone 12]
 - OS: [e.g., iOS 15.0]
 - App Version: [e.g., 1.0.0]
 - Browser (if web): [e.g., Chrome 96]

**Additional context**
Any other relevant information.
```

## Suggesting Features

We welcome feature suggestions! Please:

1. Check if the feature has already been suggested
2. Ensure it aligns with project goals
3. Provide detailed description and use cases
4. Consider accessibility implications

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature.

**Problem It Solves**
What problem does this feature address?

**Proposed Solution**
How would this feature work?

**Alternatives Considered**
What other solutions did you consider?

**Additional Context**
Any other relevant information, mockups, or examples.
```

## Legal Content Guidelines

When adding or updating legal information:

1. **Accuracy**: Ensure information is accurate and current
2. **Sources**: Provide sources for all legal information
3. **Disclaimers**: Always include appropriate disclaimers
4. **Plain Language**: Use clear, accessible language
5. **Jurisdiction**: Clearly indicate which jurisdictions apply
6. **Links**: Verify all external links are functional

## Questions?

If you have questions:

- Check the [README](README.md)
- Review existing issues and PRs
- Ask in your pull request
- Contact: support@civilianlaw.org

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to Civilian Law of Knowledge!** Your efforts help make legal information more accessible to everyone.
