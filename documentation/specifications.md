# Presto'Go - Specifications

## What is Presto'Go?

Presto is a company that catalogs restaurants and their managers, with the aim of developing various activities around them. Firstly, the company simply wants to list restaurants in each city, along with their cuisine and managers.  

Presto's aim is to develop an application, mainly for cell phones, which will then be able to do a number of different things. Managers will be able, for example, to add, edit or delete menus and manage reservations, while customers will be able to book and order in advance, and rate restaurants.

This application is a mobile application: Presto'Go.

## What is the purpose of this project?

The purpose of this project is to develop a prototype of the Presto'Go application, which will allow us to test the concept and the technologies used. This prototype will be developed based on the following specifications.

## Specifications - Phase 1: GraphQL API

### Technical specifications

For the first phase, the prototype of the Presto'Go application will be developed as a back-end, with a GraphQL API. Presto wants the application to be developed using TypeScript. It has no preference for the database, but it must be relational and handle geospatial data. Presto would like the application to be containerized. The application must be developed using Git as a version control system, and hosted on GitHub.

As a prototype, the data used by the application will be generated randomly. The data will be stored in a database, and will be accessible via the GraphQL API.

The application should take benefits of the cache system (when possible), and should be optimized to be able to handle a large number of requests.

### Functional specifications

The goal of this first phase is to develop the back-end of the application, without authentication and authorization features. As a prototype, the application will be developed with a single user role: the administrator. The administrator will be able to perform all the actions of the application, without any restriction. In the next phases, the application will be developed with the other user roles.

It will focus on handling the following entities:
- Manager  
A manager has a first name, a last name, an email address, a phone number, and a password. A manager can manage one or more restaurants.
- Restaurant  
A restaurant has a name, an address, and a description. A restaurant may or may not have a terrace. A restaurant can have one or more cuisines, and is located in a city. A restaurant can be managed by one manager.
- Cuisine  
A cuisine has a label. A cuisine can be associated with one or more restaurants.
- City  
A city has a name and a postal code. It also has coordinates, which will be used to get the weather predictions. A city can be associated with one or more restaurants. 

#### Simplified user stories

##### Managers
- As an administrator, I want to be able to list all managers.
- As an administrator, I want to be able to add a manager.
- As an administrator, I want to be able to edit a manager.
- As an administrator, I want to be able to delete a manager.

##### Restaurants
- As an administrator, manager or customers, I want to be able to list all restaurants.
- As an administrator, manager or customers, I want to be able to get the information of a restaurant.
- As an administrator or manager, I want to be able to add a restaurant.
- As an administrator or manager, I want to be able to edit a restaurant.
- As an administrator or manager, I want to be able to delete a restaurant.

*Associations:*

- As an administrator or manager, I want to be able to add one or more cuisines to a restaurant.
- As an administrator or manager, I want to be able to remove one or more cuisines from a restaurant.
- As an administrator or manager, I want to be able to add a city to a restaurant.
- As an administrator or manager, I want to be able to edit a city from a restaurant.
- As an administrator, I want to be able to add a manager to a restaurant.
- As an administrator, I want to be able to remove a manager from a restaurant.

*Filters:*

- As an administrator, manager or customers, I want to be able to list all restaurants in a city.
- As an administrator, manager or customers, I want to be able to list all restaurants of a cuisine.
- As an administrator, manager or customers, I want to be able to list all restaurants of a cuisine in a city.
- As an administrator, I want to be able to list all restaurants of a manager.
- As an administrator, I want to be able to list all restaurants of a manager in a city.
- As an administrator, I want to be able to list all restaurants of a manager of a cuisine.
- As an administrator, I want to be able to list all restaurants of a manager of a cuisine in a city.

##### Cuisines
- As an administrator, manager or customers, I want to be able to list all cuisines.
- As an administrator, I want to be able to add a cuisine.
- As an administrator, I want to be able to edit a cuisine.
- As an administrator, I want to be able to delete a cuisine.

##### Cities
- As an administrator, manager or customers, I want to be able to list all cities.
- As an administrator, manager or customers, I want to be able to get the weather predictions of a city.
- As an administrator, I want to be able to add a city.
- As an administrator, I want to be able to edit a city.
- As an administrator, I want to be able to delete a city.

As we don't include the authentication and authorization features in the phase 1 of the project, this phase will focus on the administrator user stories.

## Specifications - Phase 2: Mobile application

The specifications of the second phase will be defined later.

