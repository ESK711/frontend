import { ApolloClient, ApolloClientOptions, ApolloLink, InMemoryCache } from '@apollo/client/core'
import { onError } from '@apollo/client/link/error'
import { HttpLink } from 'apollo-angular/http'

// export function createApollo(httpLink: HttpLink): ApolloClientOptions<any> {
export function createApollo(httpLink: HttpLink): ApolloClient<any> {
  const ENDPOINT = process.env.LINK

  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
      graphQLErrors.forEach(({ message, locations, path }) =>
        console.log(
          `[GraphQL error]: Message: ${ message }, Location: ${ locations }, Path: ${ path }`
        )
      )
    }

    if (networkError) {
      console.log(`[Network error]: ${ networkError }`)
    }
  })

  const http = httpLink.create({ uri: ENDPOINT })
  const link = ApolloLink.from([errorLink, http])
  const cache = new InMemoryCache(),

  apolloClient = new ApolloClient({
    cache,
    link
  })

  return apolloClient

}

export function createNamedApollo(httpLink: HttpLink): Record<string, ApolloClientOptions<any>> {
  const ENDPOINT_2 = process.env.LINK_2

  const http = httpLink.create({ uri: ENDPOINT_2 })
  const link = ApolloLink.from([http])
  const cache = new InMemoryCache()

  return {
    second: {
      name: 'second',
      cache,
      link
    }
  }

}
