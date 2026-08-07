# Part 3 — Core Features (Minimum Viable Product)

# Objective

The MVP is not intended to be feature-complete.

Its purpose is to become immediately useful in real-world property management while establishing the architecture for future expansion.

Every feature in the MVP should reduce mental load and provide daily value.

The MVP should feel polished, not incomplete.

---

# MVP Modules

The initial release contains only the following modules.

Dashboard

Assets

Projects

Tasks

Search

Property Health

Property Map (Basic)

Settings

Import / Export

Everything else is deferred until later milestones.

---

# Dashboard

The Dashboard is the application's home screen.

It should answer one question:

"What should I do right now?"

The dashboard should never become a dumping ground for widgets.

Every element must justify its existence.

---

Dashboard Sections

Mission Brief

Today's Recommended Work

Critical Issues

Upcoming Deadlines

Weather Summary (if available)

Recently Updated Projects

Recently Added Photos

Quick Search

Property Health

Available Time Selector

Energy Selector

Quick Add

---

# Mission Brief

The application generates a short summary.

Examples

Heavy rain expected tomorrow.
Finish Roof Flashing before 3 PM.

Three projects are blocked waiting on materials.

Bathroom renovation is 82% complete.

Smoke detector maintenance becomes overdue next week.

Mission Brief should always be concise.

Maximum four items.

---

# Energy Selector

The user selects current energy level.

Dead

Low

Normal

High

Focused

Recommendations update automatically.

Energy should influence recommendations.

It should never hide projects.

Only reorder them.

---

# Time Available

User chooses available work time.

15 Minutes

30 Minutes

1 Hour

2 Hours

Half Day

Full Day

Recommendations update accordingly.

---

# Property Health

Displayed prominently.

Health should be calculated.

Never manually entered.

Overall Property Health

Each Structure

Each Room

Each Asset

Health ranges

Excellent

Good

Fair

Poor

Critical

Use both percentage and descriptive status.

---

# Assets

Assets are the foundation of the application.

Everything belongs to an Asset.

Examples

House

Garage

Workshop

Roof

HVAC

Kitchen

Bathroom

Driveway

Generator

Vehicle

Garden

Well Pump

Tree

Fence

---

Each Asset Contains

Name

Description

Parent Asset

Child Assets

Health

Photos

Documents

Projects

Maintenance

Inventory

History

Tags

Location

Notes

---

Asset Views

List View

Card View

Tree View

Future

Property Map View

---

# Projects

Projects represent finite work.

Projects always belong to one or more Assets.

Examples

Replace drywall

Paint bathroom

Repair roof flashing

Install ceiling fan

Replace flooring

Projects are not recurring.

Recurring work belongs to Maintenance.

---

Project Fields

Title

Description

Status

Priority Score

Risk Score

Opportunity Score

Estimated Cost

Actual Cost

Estimated Time

Actual Time

Difficulty

Energy Requirement

Season

Weather Dependency

Required Materials

Required Tools

Required Skills

Dependencies

Photos

Documents

Tasks

Notes

Created Date

Last Updated

Completion Date

---

Project Status

Idea

Planned

Ready

Waiting

Blocked

In Progress

Paused

Completed

Archived

---

Project Views

Card

Table

Kanban

Timeline (Future)

---

# Tasks

Tasks belong to Projects.

Tasks should remain small.

A Project should describe an outcome.

Tasks describe actions.

Example

Project

Repair Bathroom Wall

Tasks

Remove damaged drywall

Measure replacement

Buy drywall

Install drywall

Tape joints

Apply mud

Sand

Prime

Paint

Tasks may contain

Checklist Items

Notes

Photos

Time Estimate

Completion State

---

# Search

Search should be available globally.

Search is a primary navigation tool.

Search Categories

Assets

Projects

Tasks

Inventory

Documents

Photos

Tags

Rooms

Manufacturers

Model Numbers

Serial Numbers

Notes

Search should update instantly.

---

# Quick Add

Accessible from every page.

Quick Add should allow

Project

Task

Asset

Photo

Inventory Item

Maintenance Record

Note

The user should never need to navigate away simply to capture information.

---

# Property Map (Initial)

The first version is intentionally simple.

Capabilities

Upload floorplan image

Upload property image

Draw rectangles

Draw polygons

Name regions

Assign Assets

Assign Projects

Select regions

Display health colors

Display issue count

The map is informational.

Advanced editing comes later.

---

# Health System

Health is calculated automatically.

Health should consider

Active issues

Risk

Deferred maintenance

Project age

Severity

Recent inspections

Completed repairs

Health should slowly recover as issues are resolved.

Users never directly edit health.

---

# Priority System

Priority is calculated.

Inputs include

Risk

Safety

Damage Potential

Cost of Delay

Weather

Season

Deadline

Dependencies

Energy Required

Estimated Time

Opportunity

Quality of Life

Priority updates dynamically.

---

# Recommendations Engine

The application continuously evaluates projects.

Recommendations consider

Energy

Time Available

Weather

Deadlines

Risk

Dependencies

Materials Available

Store Trips

Season

The engine should recommend work.

It should never force work.

---

# Photos

MVP Photo Support

Attach to Asset

Attach to Project

Multiple Photos

Captions

Date Taken

Simple Gallery

Future

Annotations

Comparisons

Version History

---

# Documents

Attach documents to

Assets

Projects

Maintenance

Supported Types

PDF

Images

Text

Future

Office Documents

CAD Files

Blueprints

---

# Tags

Global tagging system.

Examples

Electrical

Plumbing

Roof

Critical

Warranty

Exterior

Summer

Inspection

DIY

Contractor

Tags improve search.

Tags never replace hierarchy.

---

# Settings

Settings remain minimal.

Theme

Units

Location

Weather

Backup

Restore

Import

Export

Debug Mode

Modules Enabled

---

# Import / Export

Users can export

Entire Database

Single Property

Asset

Project

Settings

Photos (future ZIP export)

Imports should validate data before saving.

---

# MVP Success Criteria

The MVP is successful if a homeowner can

Understand their property's condition.

Know what to work on next.

Record repairs.

Track ongoing projects.

Locate information quickly.

Search the entire property.

View property health.

Safely back up all data.

The MVP should already be useful enough for daily use before any advanced modules are added.

Future features must enhance this foundation rather than replace it.