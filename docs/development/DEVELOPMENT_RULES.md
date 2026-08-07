# Part 8 — AI Implementation Instructions, Engineering Constraints, and Project Constitution

# Purpose

This document defines the engineering philosophy, implementation constraints, and development workflow for Homestead.

It is intended for both human developers and AI coding assistants.

This document takes precedence over implementation convenience.

Whenever uncertainty exists, developers should refer to these principles before writing code.

---

# Project Constitution

The following rules are considered constitutional.

Violating these rules requires explicit justification.

---

## Rule 1

The application exists to reduce cognitive load.

Every feature must make operating a property simpler.

If a feature increases complexity more than usefulness, it should not be implemented.

---

## Rule 2

Offline operation is mandatory.

Internet access is optional.

The application must remain fully usable without connectivity.

Weather is an enhancement.

Synchronization is an enhancement.

AI is an enhancement.

The application itself is not.

---

## Rule 3

User ownership is absolute.

Users own

their data

their backups

their exports

their history

their privacy

No feature should compromise ownership.

---

## Rule 4

The Asset Model is sacred.

Everything belongs to an Asset.

Projects

Maintenance

Photos

Inventory

Documents

History

Sensors

Automation

Future modules must extend this model rather than replacing it.

---

## Rule 5

Calculated values should remain deterministic.

Health

Priority

Recommendations

Risk

Opportunity

These should always be explainable.

AI may explain calculations.

AI should not silently replace them.

---

## Rule 6

No hidden automation.

Whenever the application changes something automatically, it should be possible for the user to understand why.

Example

Roof Priority increased

Reason

Heavy rain expected tomorrow.

Never hide reasoning.

---

## Rule 7

Do not build generic productivity software.

Homestead is not

Notion

Todoist

Trello

Monday

ClickUp

Asana

Obsidian

Those are excellent products.

Homestead solves a different problem.

---

# Engineering Principles

Prefer boring technology.

Choose reliability over novelty.

Avoid dependencies when native browser capabilities are sufficient.

Every dependency must justify its existence.

---

# Technology Constraints

Preferred

HTML

CSS

JavaScript

IndexedDB

Service Workers

SVG

Canvas

Web Components (acceptable)

Avoid unless justified

React

Angular

Vue

Electron

Large UI frameworks

Heavy state libraries

Build systems that complicate contribution

If a framework is introduced, document exactly why native APIs were insufficient.

---

# CSS Philosophy

Use CSS variables.

Support themes.

Avoid inline styles.

Avoid utility-class dependency.

Prefer semantic class names.

Support reduced motion.

Support high contrast.

Desktop-first.

Responsive without separate mobile applications.

---

# JavaScript Philosophy

ES Modules

Small files

Pure functions where practical

Single responsibility

Avoid global variables

Avoid side effects

Avoid deeply nested logic

Use descriptive names

Document intent

Prefer readability over brevity

---

# HTML Philosophy

Semantic HTML

Accessible labels

Keyboard navigation

Minimal DOM depth

Meaningful IDs

Meaningful class names

Avoid unnecessary wrappers

---

# State Management

Single application state.

Modules subscribe to changes.

Never duplicate state.

Never manually synchronize duplicate information.

Normalize data.

Relationships use IDs.

---

# Error Philosophy

Applications should fail gracefully.

Corrupted imports

Missing files

Broken photos

Invalid JSON

Missing settings

Unexpected browser behavior

All should produce meaningful recovery paths.

Never silently discard user data.

---

# Autosave

Autosave should be frequent.

Never interrupt the user.

Never require manual saves.

Autosave should feel invisible.

---

# Import Philosophy

Users should trust importing.

Validate first.

Explain problems.

Preview changes.

Never overwrite silently.

---

# Export Philosophy

Exports should always remain usable.

Readable JSON.

Portable.

Versioned.

Future-compatible.

No proprietary formats.

---

# Search Philosophy

Search is navigation.

Users should not browse for information that can be searched.

Search should become the fastest way to use the application.

---

# AI Usage Philosophy

Future AI assistants should follow these rules.

Never invent data.

Never modify records automatically.

Always explain reasoning.

Reference actual project information.

Recommend.

Never decide.

AI exists to assist.

The human remains in control.

---

# Recommendation Philosophy

Recommendations should be

Actionable

Realistic

Transparent

Explainable

Weather-aware

Energy-aware

Budget-aware

Inventory-aware

Time-aware

Recommendations should reduce planning.

Not remove agency.

---

# Module Philosophy

Every module should have

Single responsibility

Independent UI

Independent controller

Independent model

Independent tests

Modules communicate through events.

Not direct dependencies.

---

# Plugin Philosophy

Future plugins should

Register themselves

Declare capabilities

Avoid modifying core modules

Use public APIs

Gracefully uninstall

The core application should not know plugin implementation details.

---

# Future Synchronization

Synchronization should be optional.

Potential providers

Local Folder

NAS

Dropbox

Google Drive

OneDrive

Syncthing

Git Repository

Custom Server

No provider should become mandatory.

---

# Future Multi-User Support

Architecture should anticipate

Multiple accounts

Permissions

Shared households

Contractors

Read-only users

Audit logs

The MVP remains single-user.

---

# Future Mobile Strategy

Prefer Progressive Web App.

Avoid maintaining separate codebases.

One application.

Responsive interface.

Feature parity where practical.

---

# Security Principles

Escape user input.

Validate imports.

Hash large files.

Protect document metadata.

Future encrypted vault support.

Never execute imported code.

---

# Performance Principles

Optimize only after measurement.

Avoid premature optimization.

Prioritize perceived responsiveness.

Use lazy loading where appropriate.

Virtualize very large lists.

Cache intelligently.

Never sacrifice maintainability for micro-optimizations.

---

# Documentation Standards

Every major module should include

README

Architecture notes

Public API

Known limitations

Future improvements

Complex algorithms should include explanatory diagrams where appropriate.

---

# Git Strategy

Small commits.

Meaningful messages.

Feature branches.

Review before merge.

Tag releases.

Maintain changelog.

Semantic versioning.

---

# AI Coding Workflow

When an AI contributes code, it should follow this sequence.

1.

Understand existing architecture.

2.

Review related modules.

3.

Identify dependencies.

4.

Propose implementation.

5.

Implement smallest complete feature.

6.

Test.

7.

Refactor if necessary.

8.

Update documentation.

9.

Avoid unrelated changes.

AI should never rewrite working systems simply because another approach exists.

---

# Code Review Checklist

Before merging code, verify

Architecture respected

Accessibility maintained

Performance acceptable

Offline compatibility maintained

Search indexing updated

History preserved

Data migration handled

Tests updated

Documentation updated

No duplicate logic introduced

---

# Definition of Done

A feature is complete only when

Functionality implemented

Tests passing

Accessibility verified

Documentation updated

Import/export compatible

Offline operation confirmed

Performance acceptable

Code reviewed

No placeholder code remains

---

# Long-Term Vision

Homestead should become software that users trust for decades.

A homeowner should be able to install it today and still rely on the same data twenty years from now.

Technology will change.

Frameworks will change.

Browsers will change.

The user's knowledge about their property should not.

That knowledge is the true product.

Everything else is implementation.

---

# Closing Statement

Homestead is an investment in memory.

It exists so that future decisions become easier than today's decisions.

Every repair recorded.

Every lesson preserved.

Every improvement remembered.

The software should quietly become the trusted memory of the property, allowing its owner to spend less time remembering and more time building, maintaining, and enjoying the place they call home.