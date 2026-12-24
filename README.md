# Sheet Music Licence Proof

A dApp that keeps a public record of licences for digital sheet music.

## What it does

## Tech stack

## Getting started

## Tests

## Deployment

## Design decisions

- `getLicence` never reverts. For a licence number that does not exist it returns status `NotFound` and empty fields, so the app can show "Not found" without handling an error.

## Licence
