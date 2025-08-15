import Head from "next/head";
import { Flex, Text } from "@chakra-ui/react";
export default function Home() {
  return (
    <>
      <Head>
        <title>Barber App - Gestão de barbearia</title>
      </Head>
      <Flex
        background={"barber.900"}
        height="100vh"
        align="center"
        justify="center"
      >
        <Text color={"white"} fontSize="4xl">
          Barber App
        </Text>
      </Flex>
    </>
  );
}
