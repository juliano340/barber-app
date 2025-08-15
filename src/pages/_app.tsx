// pages/_app.tsx
import type { AppProps } from "next/app";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "../theme";
import { AuthProvider } from "../context/AuthContext";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </ChakraProvider>
  );
}
