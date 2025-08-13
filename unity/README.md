# Unity AR/VR Implementation

This directory contains the Unity project for AR/VR experiences in the IQ Critical Thinking app.

## Requirements
- Unity 2022.3 LTS or later
- AR Foundation package
- XR Interaction Toolkit
- WebXR Export package (for web builds)

## Project Structure
- Assets/ - All Unity assets (scenes, scripts, models)
- Packages/ - Unity package dependencies
- ProjectSettings/ - Unity project configuration

## Setup
1. Open project in Unity Hub
2. Install required packages via Package Manager
3. Configure build settings for target platforms

## WebXR Integration
- Uses WebXR Export package
- Interfaces with React frontend via JavaScript interop
- Supports Meta Quest, HoloLens, and WebXR browsers

## Development Notes
- All AR/VR scenes should be saved in Assets/Scenes/
- Scripts should follow C# coding standards
- Test on target devices regularly
