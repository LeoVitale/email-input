# Environment Setup

## API Keys Configuration

To use TaskMaster AI features, you'll need to create a `.env` file in the project root with your API keys:

```bash
# Required for TaskMaster AI functionality
ANTHROPIC_API_KEY=your_anthropic_api_key_here
PERPLEXITY_API_KEY=your_perplexity_api_key_here

# Optional - only add if you plan to use these AI providers
OPENAI_API_KEY=your_openai_key_here
GOOGLE_API_KEY=your_google_key_here
XAI_API_KEY=your_xai_key_here
OPENROUTER_API_KEY=your_openrouter_key_here
MISTRAL_API_KEY=your_mistral_key_here
AZURE_OPENAI_API_KEY=your_azure_key_here
OLLAMA_API_KEY=your_ollama_key_here
```

## Important Security Note

**Never commit API keys to version control.** The `.env` file is already included in `.gitignore` to prevent accidental commits.

## TaskMaster Configuration

The `.cursor/mcp.json` file contains placeholder values for security. Your actual API keys should be stored in the `.env` file only.

## ChipsInput Component

This project includes a fully-featured ChipsInput component for email address management with:

- ✅ **Email Validation**: RFC 5322 compliant validation
- ✅ **Keyboard Navigation**: Arrow keys, Enter, Backspace, Delete
- ✅ **Accessibility**: ARIA labels, screen reader support
- ✅ **Customizable**: Styling, validation, separators
- ✅ **Responsive**: Mobile-friendly design
- ✅ **TypeScript**: Full type safety
