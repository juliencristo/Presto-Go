import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import { RestaurantModel, CityModel, ManagerModel, CuisineModel } from '../prisma/models';
import { PersonModel } from './dataset/people';
import { Context } from './index';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
};

export enum CacheControlScope {
  Private = 'PRIVATE',
  Public = 'PUBLIC'
}

export type City = {
  __typename?: 'City';
  coordinates: Coordinates;
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  postcode: Scalars['String']['output'];
  restaurants?: Maybe<Array<Restaurant>>;
  weather: Weather;
};

export type CityNameFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type CityWhereInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<CityNameFilter>;
  postcode?: InputMaybe<Scalars['String']['input']>;
};

export type Coordinates = {
  __typename?: 'Coordinates';
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
};

export type Cuisine = {
  __typename?: 'Cuisine';
  id: Scalars['Int']['output'];
  label: Scalars['String']['output'];
  restaurants?: Maybe<Array<Restaurant>>;
};

export type Manager = {
  __typename?: 'Manager';
  email: Scalars['String']['output'];
  firstname: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  lastname: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  restaurants?: Maybe<Array<Restaurant>>;
};

export type ManagerWhereInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstname?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['Int']['input']>;
  lastname?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createCity?: Maybe<City>;
  createCuisine?: Maybe<Cuisine>;
  createManager?: Maybe<Manager>;
  createRestaurant?: Maybe<Restaurant>;
  deleteCity?: Maybe<City>;
  deleteCuisine?: Maybe<Cuisine>;
  deleteManager?: Maybe<Manager>;
  deleteRestaurant?: Maybe<Restaurant>;
  updateCity?: Maybe<City>;
  updateManager?: Maybe<Manager>;
  updateRestaurant?: Maybe<Restaurant>;
};


export type MutationCreateCityArgs = {
  data: NewCity;
};


export type MutationCreateCuisineArgs = {
  label?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCreateManagerArgs = {
  data: NewManager;
};


export type MutationCreateRestaurantArgs = {
  data: NewRestaurant;
};


export type MutationDeleteCityArgs = {
  id?: InputMaybe<Scalars['Int']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDeleteCuisineArgs = {
  id: Scalars['Int']['input'];
};


export type MutationDeleteManagerArgs = {
  id?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationDeleteRestaurantArgs = {
  id: Scalars['Int']['input'];
};


export type MutationUpdateCityArgs = {
  data: UpdatedCity;
};


export type MutationUpdateManagerArgs = {
  data?: InputMaybe<UpdatedManager>;
  id: Scalars['Int']['input'];
};


export type MutationUpdateRestaurantArgs = {
  data: UpdatedRestaurant;
};

export type NewCity = {
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
  name: Scalars['String']['input'];
  postcode: Scalars['String']['input'];
};

export type NewManager = {
  email: Scalars['String']['input'];
  firstname: Scalars['String']['input'];
  lastname: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export type NewRestaurant = {
  address: Scalars['String']['input'];
  cityId: Scalars['Int']['input'];
  cuisinesIds?: InputMaybe<Array<Scalars['Int']['input']>>;
  description: Scalars['String']['input'];
  managerId: Scalars['Int']['input'];
  name: Scalars['String']['input'];
  terrace: Scalars['Boolean']['input'];
};

export type Person = {
  __typename?: 'Person';
  age: Scalars['Int']['output'];
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  partner: Person;
};

export type Prediction = {
  __typename?: 'Prediction';
  condition: Scalars['String']['output'];
  date: Scalars['Date']['output'];
  temperature: Scalars['Float']['output'];
};

export type Query = {
  __typename?: 'Query';
  cities: Array<City>;
  city?: Maybe<City>;
  cuisine?: Maybe<Cuisine>;
  cuisines: Array<Cuisine>;
  hello: Scalars['String']['output'];
  manager?: Maybe<Manager>;
  managers: Array<Manager>;
  people?: Maybe<Array<Maybe<Person>>>;
  person?: Maybe<Person>;
  restaurant?: Maybe<Restaurant>;
  restaurants: Array<Restaurant>;
};


export type QueryCitiesArgs = {
  where?: InputMaybe<CityWhereInput>;
};


export type QueryCityArgs = {
  id: Scalars['Int']['input'];
};


export type QueryCuisineArgs = {
  id: Scalars['Int']['input'];
};


export type QueryManagerArgs = {
  id: Scalars['Int']['input'];
};


export type QueryManagersArgs = {
  where?: InputMaybe<ManagerWhereInput>;
};


export type QueryPersonArgs = {
  id: Scalars['Int']['input'];
};


export type QueryRestaurantArgs = {
  id: Scalars['Int']['input'];
};


export type QueryRestaurantsArgs = {
  where?: InputMaybe<RestaurantWhereInput>;
};

export type Restaurant = {
  __typename?: 'Restaurant';
  address: Scalars['String']['output'];
  city: City;
  cuisines?: Maybe<Array<Cuisine>>;
  description: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  manager: Manager;
  name: Scalars['String']['output'];
  terrace: Scalars['Boolean']['output'];
};

export type RestaurantNameFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type RestaurantWhereInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  cityId?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['Int']['input']>;
  managerId?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<RestaurantNameFilter>;
  terrace?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdatedCity = {
  id: Scalars['Int']['input'];
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
};

export type UpdatedManager = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstname?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  lastname?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type UpdatedRestaurant = {
  address?: InputMaybe<Scalars['String']['input']>;
  cityId?: InputMaybe<Scalars['Int']['input']>;
  cuisinesIds?: InputMaybe<Array<Scalars['Int']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  managerId?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  terrace?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Weather = {
  __typename?: 'Weather';
  forecast: Array<Maybe<Prediction>>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CacheControlScope: CacheControlScope;
  City: ResolverTypeWrapper<CityModel>;
  CityNameFilter: CityNameFilter;
  CityWhereInput: CityWhereInput;
  Coordinates: ResolverTypeWrapper<Coordinates>;
  Cuisine: ResolverTypeWrapper<CuisineModel>;
  Date: ResolverTypeWrapper<Scalars['Date']['output']>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Manager: ResolverTypeWrapper<ManagerModel>;
  ManagerWhereInput: ManagerWhereInput;
  Mutation: ResolverTypeWrapper<{}>;
  NewCity: NewCity;
  NewManager: NewManager;
  NewRestaurant: NewRestaurant;
  Person: ResolverTypeWrapper<PersonModel>;
  Prediction: ResolverTypeWrapper<Prediction>;
  Query: ResolverTypeWrapper<{}>;
  Restaurant: ResolverTypeWrapper<RestaurantModel>;
  RestaurantNameFilter: RestaurantNameFilter;
  RestaurantWhereInput: RestaurantWhereInput;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  UpdatedCity: UpdatedCity;
  UpdatedManager: UpdatedManager;
  UpdatedRestaurant: UpdatedRestaurant;
  Weather: ResolverTypeWrapper<Weather>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  City: CityModel;
  CityNameFilter: CityNameFilter;
  CityWhereInput: CityWhereInput;
  Coordinates: Coordinates;
  Cuisine: CuisineModel;
  Date: Scalars['Date']['output'];
  Float: Scalars['Float']['output'];
  Int: Scalars['Int']['output'];
  Manager: ManagerModel;
  ManagerWhereInput: ManagerWhereInput;
  Mutation: {};
  NewCity: NewCity;
  NewManager: NewManager;
  NewRestaurant: NewRestaurant;
  Person: PersonModel;
  Prediction: Prediction;
  Query: {};
  Restaurant: RestaurantModel;
  RestaurantNameFilter: RestaurantNameFilter;
  RestaurantWhereInput: RestaurantWhereInput;
  String: Scalars['String']['output'];
  UpdatedCity: UpdatedCity;
  UpdatedManager: UpdatedManager;
  UpdatedRestaurant: UpdatedRestaurant;
  Weather: Weather;
};

export type CacheControlDirectiveArgs = {
  inheritMaxAge?: Maybe<Scalars['Boolean']['input']>;
  maxAge?: Maybe<Scalars['Int']['input']>;
  scope?: Maybe<CacheControlScope>;
};

export type CacheControlDirectiveResolver<Result, Parent, ContextType = Context, Args = CacheControlDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type CityResolvers<ContextType = Context, ParentType extends ResolversParentTypes['City'] = ResolversParentTypes['City']> = {
  coordinates?: Resolver<ResolversTypes['Coordinates'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  postcode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  restaurants?: Resolver<Maybe<Array<ResolversTypes['Restaurant']>>, ParentType, ContextType>;
  weather?: Resolver<ResolversTypes['Weather'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CoordinatesResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Coordinates'] = ResolversParentTypes['Coordinates']> = {
  latitude?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  longitude?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CuisineResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Cuisine'] = ResolversParentTypes['Cuisine']> = {
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  label?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  restaurants?: Resolver<Maybe<Array<ResolversTypes['Restaurant']>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface DateScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Date'], any> {
  name: 'Date';
}

export type ManagerResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Manager'] = ResolversParentTypes['Manager']> = {
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  firstname?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lastname?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  phone?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  restaurants?: Resolver<Maybe<Array<ResolversTypes['Restaurant']>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createCity?: Resolver<Maybe<ResolversTypes['City']>, ParentType, ContextType, RequireFields<MutationCreateCityArgs, 'data'>>;
  createCuisine?: Resolver<Maybe<ResolversTypes['Cuisine']>, ParentType, ContextType, Partial<MutationCreateCuisineArgs>>;
  createManager?: Resolver<Maybe<ResolversTypes['Manager']>, ParentType, ContextType, RequireFields<MutationCreateManagerArgs, 'data'>>;
  createRestaurant?: Resolver<Maybe<ResolversTypes['Restaurant']>, ParentType, ContextType, RequireFields<MutationCreateRestaurantArgs, 'data'>>;
  deleteCity?: Resolver<Maybe<ResolversTypes['City']>, ParentType, ContextType, Partial<MutationDeleteCityArgs>>;
  deleteCuisine?: Resolver<Maybe<ResolversTypes['Cuisine']>, ParentType, ContextType, RequireFields<MutationDeleteCuisineArgs, 'id'>>;
  deleteManager?: Resolver<Maybe<ResolversTypes['Manager']>, ParentType, ContextType, Partial<MutationDeleteManagerArgs>>;
  deleteRestaurant?: Resolver<Maybe<ResolversTypes['Restaurant']>, ParentType, ContextType, RequireFields<MutationDeleteRestaurantArgs, 'id'>>;
  updateCity?: Resolver<Maybe<ResolversTypes['City']>, ParentType, ContextType, RequireFields<MutationUpdateCityArgs, 'data'>>;
  updateManager?: Resolver<Maybe<ResolversTypes['Manager']>, ParentType, ContextType, RequireFields<MutationUpdateManagerArgs, 'id'>>;
  updateRestaurant?: Resolver<Maybe<ResolversTypes['Restaurant']>, ParentType, ContextType, RequireFields<MutationUpdateRestaurantArgs, 'data'>>;
};

export type PersonResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Person'] = ResolversParentTypes['Person']> = {
  age?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  partner?: Resolver<ResolversTypes['Person'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type PredictionResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Prediction'] = ResolversParentTypes['Prediction']> = {
  condition?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  date?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
  temperature?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  cities?: Resolver<Array<ResolversTypes['City']>, ParentType, ContextType, Partial<QueryCitiesArgs>>;
  city?: Resolver<Maybe<ResolversTypes['City']>, ParentType, ContextType, RequireFields<QueryCityArgs, 'id'>>;
  cuisine?: Resolver<Maybe<ResolversTypes['Cuisine']>, ParentType, ContextType, RequireFields<QueryCuisineArgs, 'id'>>;
  cuisines?: Resolver<Array<ResolversTypes['Cuisine']>, ParentType, ContextType>;
  hello?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  manager?: Resolver<Maybe<ResolversTypes['Manager']>, ParentType, ContextType, RequireFields<QueryManagerArgs, 'id'>>;
  managers?: Resolver<Array<ResolversTypes['Manager']>, ParentType, ContextType, Partial<QueryManagersArgs>>;
  people?: Resolver<Maybe<Array<Maybe<ResolversTypes['Person']>>>, ParentType, ContextType>;
  person?: Resolver<Maybe<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<QueryPersonArgs, 'id'>>;
  restaurant?: Resolver<Maybe<ResolversTypes['Restaurant']>, ParentType, ContextType, RequireFields<QueryRestaurantArgs, 'id'>>;
  restaurants?: Resolver<Array<ResolversTypes['Restaurant']>, ParentType, ContextType, Partial<QueryRestaurantsArgs>>;
};

export type RestaurantResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Restaurant'] = ResolversParentTypes['Restaurant']> = {
  address?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  city?: Resolver<ResolversTypes['City'], ParentType, ContextType>;
  cuisines?: Resolver<Maybe<Array<ResolversTypes['Cuisine']>>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  manager?: Resolver<ResolversTypes['Manager'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  terrace?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type WeatherResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Weather'] = ResolversParentTypes['Weather']> = {
  forecast?: Resolver<Array<Maybe<ResolversTypes['Prediction']>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = Context> = {
  City?: CityResolvers<ContextType>;
  Coordinates?: CoordinatesResolvers<ContextType>;
  Cuisine?: CuisineResolvers<ContextType>;
  Date?: GraphQLScalarType;
  Manager?: ManagerResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Person?: PersonResolvers<ContextType>;
  Prediction?: PredictionResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Restaurant?: RestaurantResolvers<ContextType>;
  Weather?: WeatherResolvers<ContextType>;
};

export type DirectiveResolvers<ContextType = Context> = {
  cacheControl?: CacheControlDirectiveResolver<any, any, ContextType>;
};
