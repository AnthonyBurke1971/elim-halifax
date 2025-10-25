# Faith Companion App

## Overview

The Faith Companion App is a Next.js-based web application created for the Halifax Elim Church community. It provides four distinct AI-powered faith companions that help users connect with their spirituality through conversation:

1. **Faith Companion** - Offers Scripture, reflection, and prayer guidance for daily life
2. **Faith Builder** - Provides Bible insights, devotionals, and practical faith teaching
3. **Faith in Practice** - Guides users in turning belief into action through service and compassion
4. **Faith & Mindfulness** - Delivers calm reflection, prayers, and mindfulness practices

Each companion is powered by OpenAI's GPT models with specialized system prompts that guide conversations toward specific spiritual needs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 15 with App Router**
- **Problem**: Need a modern, performant web framework with server-side capabilities
- **Solution**: Next.js 15 using the App Router pattern for file-based routing and React Server Components
- **Rationale**: Provides excellent developer experience, built-in API routes, and optimal performance through automatic code splitting and server-side rendering

**UI Approach: React 19 with TypeScript**
- **Problem**: Ensuring type safety and component reusability across four similar chat interfaces
- **Solution**: TypeScript for type safety, shared component patterns for the four companion chat interfaces
- **Architecture**: Each companion (FaithCompanion, FaithBuilder, FaithPractice, FaithMindfulness) is a separate component with identical structure but different API endpoints

**Styling Strategy: Tailwind CSS**
- **Problem**: Need consistent, maintainable styling across the application
- **Solution**: Utility-first CSS framework with custom color extensions
- **Benefits**: Rapid development, small bundle sizes, consistent design tokens (primary: #4F46E5, secondary: #7C3AED)

### Backend Architecture

**API Design: Next.js API Routes**
- **Problem**: Need secure server-side endpoints for OpenAI integration
- **Solution**: Four separate API route handlers (`/api/faith-companion`, `/api/faith-builder`, `/api/faith-practice`, `/api/faith-mindfulness`)
- **Pattern**: Each route follows the same structure: receive user message, append system prompt, call OpenAI, return response

**AI Integration Architecture**
- **Service**: OpenAI GPT-4o-mini model
- **Configuration**: Environment-based API key and base URL for flexibility
- **Prompting Strategy**: Each companion has a unique system prompt that defines its personality, purpose, and response style
- **Temperature**: Set to 0.7 for balanced creativity and consistency

**State Management**
- **Approach**: Local component state using React hooks
- **Pattern**: Each companion maintains its own message history in useState
- **Rationale**: Simple, effective for chat interfaces without complex cross-component data sharing needs

### Error Handling

**User-Facing Errors**
- **Strategy**: Graceful degradation with friendly error messages
- **Implementation**: Try-catch blocks in both frontend and API routes, generic error responses to avoid exposing system details

### Configuration Management

**Environment Variables**
- `AI_INTEGRATIONS_OPENAI_API_KEY`: OpenAI authentication
- `AI_INTEGRATIONS_OPENAI_BASE_URL`: Allows custom OpenAI-compatible endpoints

**Build Configuration**
- Port 5000 for both development and production
- React Strict Mode enabled for development best practices
- TypeScript strict mode for maximum type safety

## External Dependencies

### Third-Party Services

**OpenAI API (Primary AI Provider)**
- **Purpose**: Powers all four faith companion conversations
- **Integration**: Official `openai` npm package (v6.7.0)
- **Model**: GPT-4o-mini for cost-effective, high-quality responses
- **Authentication**: API key via environment variable
- **Flexibility**: Configurable base URL to support alternative OpenAI-compatible providers

### Core Framework Dependencies

**Next.js (v15.1.0)**
- Full-stack React framework
- Provides routing, API routes, and build optimization

**React (v19.0.0)**
- UI component library
- Latest version with improved performance and developer experience

### Styling Dependencies

**Tailwind CSS (v3.4.0)**
- Utility-first CSS framework
- Includes PostCSS and Autoprefixer for CSS processing

### Development Dependencies

**TypeScript (v5.6.0)**
- Static type checking
- Enhanced IDE support and code quality

**Type Definitions**
- `@types/node`, `@types/react`, `@types/react-dom` for TypeScript integration

### Notable Architecture Decisions

**No Database**
- **Current State**: Application does not persist conversation history
- **Rationale**: Simplifies initial deployment and reduces infrastructure requirements
- **Future Consideration**: Message history is ephemeral (resets on page refresh)

**No Authentication**
- **Current State**: Open access to all companions
- **Rationale**: Community-focused tool without sensitive personal data
- **Security**: API keys secured server-side via environment variables

**Component Duplication**
- **Pattern**: Four nearly identical companion components
- **Trade-off**: Slight code duplication in exchange for clear separation of concerns and easy independent modification
- **Alternative Considered**: Single configurable component with props, but current approach provides better clarity for each companion's unique purpose
