# Part 5 — Data Model, Domain Objects, and Relationships

# Purpose

This document defines the canonical data model for Homestead.

Everything in the application should be represented by well-defined domain objects.

Every module must build upon these objects rather than inventing parallel systems.

The goal is a flexible, normalized data model capable of supporting decades of property history without redesign.

---

# Design Principles

Every object should:

- Have a globally unique identifier (UUID v4)
- Record creation and modification timestamps
- Maintain a history of significant changes
- Support tags
- Support notes
- Support attachments
- Support relationships to other objects
- Be exportable as JSON

Objects should reference one another by ID rather than nesting copies of data.

---

# Core Object Types

The core system consists of the following domain objects:

Property

Asset

Project

Task

Maintenance Record

Inventory Item

Document

Photo

Tag

Location

Person (future)

Contractor (future)

Vendor (future)

Weather Event (future)

Inspection (future)

Automation (future)

---

# Universal Metadata

Every object inherits the following fields.

```text
id (UUID)

createdAt

updatedAt

archived

deleted

version

tags[]

notes

attachments[]

customFields{}
```

Objects are never physically deleted by default.

Soft deletion should be used whenever possible.

---

# Property

Represents a complete managed property.

Examples

Primary Home

Vacation Home

Rental Property

Future Farm

Fields

```text
id

name

address

timezone

gpsCoordinates

photo

propertyType

owner

settings

health

children[]

assetIds[]

mapIds[]

createdAt

updatedAt
```

A property contains every other object.

---

# Asset

Assets are the backbone of Homestead.

Everything belongs to one or more assets.

Examples

House

Garage

Roof

Kitchen

Water Heater

Generator

Truck

Workshop

Garden

Oak Tree

Electrical Panel

Fence

Bathroom Sink

Fields

```text
id

propertyId

parentAssetId

childAssetIds[]

name

type

category

manufacturer

model

serialNumber

purchaseDate

installDate

expectedLife

replacementCost

health

condition

criticality

locationId

photoIds[]

documentIds[]

projectIds[]

maintenanceIds[]

inventoryIds[]

historyIds[]

tagIds[]

notes

status
```

Assets form a hierarchical tree.

---

# Asset Health

Health is calculated.

Never manually entered.

Health considers

Open Issues

Deferred Maintenance

Age

Inspection History

Critical Failures

Environmental Exposure

Recent Repairs

Health Scale

100

Excellent

80

Good

60

Fair

40

Poor

20

Critical

0

Failed

---

# Project

Projects represent finite improvements or repairs.

Projects always belong to assets.

Fields

```text
id

assetIds[]

title

description

status

priority

risk

opportunity

estimatedCost

actualCost

estimatedHours

actualHours

difficulty

energy

season

weatherSensitivity

deadline

dependencies[]

taskIds[]

photoIds[]

documentIds[]

requiredInventory[]

requiredTools[]

requiredSkills[]

history[]

createdAt

completedAt
```

Projects may span multiple assets.

---

# Project Status

Idea

Research

Planned

Ready

Waiting

Blocked

Scheduled

Active

Paused

Completed

Cancelled

Archived

---

# Task

Tasks are actionable steps.

Tasks belong to Projects.

Fields

```text
id

projectId

parentTaskId

title

description

status

priority

estimatedMinutes

actualMinutes

assignedTo (future)

dueDate

completedDate

checklist[]

photoIds[]

documentIds[]

notes

dependencies[]
```

Tasks may contain subtasks.

---

# Maintenance Record

Represents recurring work.

Examples

Replace HVAC Filter

Change Oil

Flush Water Heater

Test Smoke Detectors

Inspect Roof

Fields

```text
id

assetId

title

frequency

frequencyUnit

lastCompleted

nextDue

estimatedTime

estimatedCost

instructions

photoIds[]

documentIds[]

history[]
```

Maintenance never becomes a Project.

Projects are finite.

Maintenance repeats.

---

# Inventory Item

Represents physical resources.

Examples

Drywall

Light Bulbs

PVC Glue

Printer Paper

Medication

Pressure Washer

Extension Cord

Fields

```text
id

name

category

subcategory

quantity

unit

minimumQuantity

desiredQuantity

purchaseDate

expirationDate

purchasePrice

averageCost

manufacturer

model

serialNumber

barcode

qrCode

locationId

assetIds[]

photoIds[]

documentIds[]

projectIds[]

supplier

status

notes
```

Inventory supports consumables and durable goods.

---

# Storage Location

Represents where something exists.

Examples

Garage Shelf 2

Workshop Drawer 5

Kitchen Pantry

Medicine Cabinet

Attic Tote 3

Fields

```text
id

parentLocationId

name

description

photo

assetId

coordinates (future)

barcode

qrCode
```

Locations form a hierarchy.

---

# Document

Represents any file.

Examples

Manual

Receipt

Invoice

Blueprint

Warranty

Inspection Report

Fields

```text
id

title

type

mimeType

fileSize

checksum

createdDate

linkedObjectIds[]

thumbnail

version
```

Documents should never duplicate data.

They reference files.

---

# Photo

Represents photographs.

Fields

```text
id

dateTaken

caption

gps

linkedObjectIds[]

thumbnail

fullImage

annotations (future)

beforeAfterGroup (future)
```

Photos should be searchable.

---

# Tag

Simple reusable categorization.

Examples

Electrical

Roof

Summer

Critical

Inspection

DIY

Purchased

Warranty

Tags supplement hierarchy.

Never replace it.

---

# Relationships

The following relationships define the system.

```text
Property

contains

Assets

Assets

contain

Assets

Assets

own

Projects

Maintenance

Inventory

Documents

Photos

Projects

contain

Tasks

Tasks

depend on

Tasks

Inventory

supports

Projects

Maintenance

supports

Assets

Documents

attach to

Everything

Photos

attach to

Everything
```

---

# Dependency Model

Projects can depend on:

Projects

Tasks

Inventory

Weather

Budget

Permits (future)

Contractor Availability (future)

Dependencies should be graph-based.

Never circular.

---

# History System

Nearly every object records significant events.

Examples

Created

Updated

Status Changed

Health Changed

Photo Added

Document Attached

Maintenance Completed

Inventory Consumed

History should support future timelines.

---

# Search Index

Every object contributes searchable fields.

Examples

Name

Description

Manufacturer

Model

Serial Number

Tags

Notes

Asset Name

Project Name

Document Text (future OCR)

Photo Captions

Search should never require users to remember where information was stored.

---

# Extensibility

Future modules should extend existing objects.

Never replace them.

Examples

Vehicle Module

extends Asset

Garden Module

extends Asset

Livestock Module

extends Asset

IoT Sensors

extend Asset

AI Assistant

reads every object

Future modules should integrate naturally without schema redesign.

---

# Guiding Rule

Every piece of information should have exactly one logical home.

Relationships connect information.

Duplication is avoided wherever possible.

The data model should remain understandable by a developer who has never seen the project before.