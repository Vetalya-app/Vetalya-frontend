# DTO mapping guide

Parse service payloads with the schemas in `src/contracts`. The metadata record DTO uses property keys defined in the resource contract. UI headers and display formatting live in the feature configuration. Use the property key for a form issue, the UI label in the form, and the opaque record ID for a table row.

Legacy positional arrays are parsed and mapped once into the mock representation. Future clinical DTOs should use dedicated mappers to resolve references, dates, audit fields, and fields requiring restricted display.
