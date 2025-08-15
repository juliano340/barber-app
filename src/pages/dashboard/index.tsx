import Head from "next/head";
import { Flex, Text } from "@chakra-ui/react";

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>Dashboard | Barber App</title>
      </Head>
      <Flex w="100%" h="100vh" align="center" justify="center" bg="gray.800">
        <Text color="white" fontSize="2xl">
          Welcome to the Dashboard!
        </Text>
      </Flex>
    </>
  );
}
