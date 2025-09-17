import {Box, Container, Flex, Heading, HStack, Text} from "@chakra-ui/react";

function App() {
    return (
        <Container
            centerContent
            minH={"100vh"}
            bg={"white"}
            color={"black"}
            p={6}
        >
            <Heading color={"blue"} fontSize={64} mb={6} mt={32}>
                Luis Fellipe Amaro
            </Heading>
            <Text fontSize={"lg"} mb={6}>
                Full-stack developer
            </Text>
            <Box bg={"gray.700"} h={"512px"} w={"1024px"} borderRadius={"lg"}>
                <Flex bg="black" p={2} borderTopRadius={"lg"} justifyContent={"space-between"}>
                    <Text fontSize="sm" color={"white"}>tech-stack</Text>
                    <HStack spacing={2}>
                        <Box bg="red.500" h={3} w={3} borderRadius={"full"}/>
                        <Box bg="yellow.500" h={3} w={3} borderRadius={"full"}/>
                        <Box bg="green.500" h={3} w={3} borderRadius={"full"}/>
                    </HStack>
                </Flex>
            </Box>
        </Container>
    );
}

export default App;
