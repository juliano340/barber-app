import Head from "next/head";
import { Button, Center, Flex, Input, Text } from "@chakra-ui/react";
import logo from "../../../public/images/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [barbershopName, setBarbershopName] = useState("");
  function handleRegister() {
    alert(
      `Email: ${email}, Password: ${password}, Barbershop: ${barbershopName}`
    );
  }
  return (
    <>
      <Head>
        <title>Barber App - Crie sua conta no Barber App</title>
      </Head>
      <Flex
        background={"barber.900"}
        height="100vh"
        align="center"
        justify="center"
      >
        <Flex width={640} direction={"column"} padding={14} rounded={8}>
          <Center p={4}>
            <Image
              src={logo}
              alt="Logo Barber App"
              width={200}
              height={100}
              quality={100}
              objectFit="fill"
            ></Image>
          </Center>
          <Input
            placeholder="Nome da barbearia"
            type="text"
            marginBottom={3}
            background={"barber.400"}
            color={"barber.100"}
            _placeholder={{ color: "barber.100" }}
            variant={"outline"}
            size={"lg"}
            value={barbershopName}
            onChange={(e) => setBarbershopName(e.target.value)}
          />

          <Input
            placeholder="Digite seu e-mail"
            type="email"
            marginBottom={3}
            background={"barber.400"}
            color={"barber.100"}
            _placeholder={{ color: "barber.100" }}
            variant={"outline"}
            size={"lg"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            placeholder="Digite sua senha"
            type="password"
            marginBottom={6}
            background={"barber.400"}
            color={"barber.100"}
            _placeholder={{ color: "barber.100" }}
            variant={"outline"}
            size={"lg"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Center>
            <Button
              background={"button.cta"}
              color={"button.default"}
              _hover={{ background: "orange.900" }}
              size={"lg"}
              width="100%"
              mb={6}
              onClick={handleRegister}
            >
              Cadastrar
            </Button>
          </Center>

          <Center>
            <Link href="/login" style={{ color: "white" }}>
              <Text cursor={"pointer"} fontSize="sm" mb={2}>
                Já tem uma conta? <strong>Acessar</strong>
              </Text>
            </Link>
          </Center>
          <Center>
            <Link href={"/forgot-password"} style={{ color: "white" }}>
              <Text cursor={"pointer"} fontSize="sm">
                Esqueci minha senha
              </Text>
            </Link>
          </Center>
        </Flex>
      </Flex>
    </>
  );
}
