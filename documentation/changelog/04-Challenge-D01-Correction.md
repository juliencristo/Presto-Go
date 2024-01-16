# 04 - Challenge #01 - Correction

## 1. Entity Relationship Diagram

The relationships between the entities are the following:
- A `Manager` manages one or more `Restaurant`s.
- A `Restaurant` has one or more `Cuisine`s.
- A `Restaurant` is located in one `City`.
- A `City` has one or more `Restaurant`s.

The updated entity relationship diagram is the following:

![Entity Relationship Diagram](../assets/erd-puml.png)

<details>
<summary>PUML</summary>

```puml
@startuml

entity Manager {
   * id
   ---
   * email
   * phone
   * password
   * firstname
   * lastname
}

entity Restaurant {
   * id
   ---
   * name
   * description
   * terrace
   * address
}

entity Cuisine {
   * id
   ---
   * label
}

entity City {
   * id
   ---
   * name
   * postcode
   * coordinates
}

Restaurant ||--o{ City
Restaurant ||--o{ Cuisine
Manager ||--o{ Restaurant

@enduml
```

</details>