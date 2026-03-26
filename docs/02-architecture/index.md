# Architecture

## Overview
The application is a Single Page Application (SPA) built with React and Vite.

## Component Hierarchy
-   **App**: Root component, handles providers (Theme, Auth).
    -   **Layout**: Global layout wrapper.
        -   **Sidebar**: Navigation.
        -   **Page Content**: Dynamic route content.

## State Management
-   **Context API**: Used for global state (Groups, Auth).
-   **Local State**: `useState` for component-specific logic.

## Routing
-   **react-router-dom**: Manages client-side navigation.
