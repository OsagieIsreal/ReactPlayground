import { Box, Input, Text } from "@chakra-ui/react"
import { Button } from "antd"
import axios from "axios"
import { useEffect, useState } from "react"

type AgifyResponse = {
    name: string
    age: number | null
    count: number
}

function ApiTest() {
    const [generatedExcuse, setGeneratedExcuse] = useState("");
    const [name, setName] = useState("");
    const [catFact, setCatFact] = useState("");
    const [predictedAge, setPredictedAge] = useState<AgifyResponse | null>(null)

    const fetchExcuse = (excuse: string) => {
        axios.get(`https://excuser-three.vercel.app/v1/excuse/${excuse}/`).then(
            (res) => {
                setGeneratedExcuse(res.data[0].excuse)
            }
        )
    }

    const fetchCatFacts = () => {
        axios.get("https://catfact.ninja/fact").then((res) => {
            setCatFact(res.data.fact);
        });
    };
    useEffect(() => {
        fetchCatFacts();
    }, []);

    const fetchData = () => {
        axios.get<AgifyResponse>(`https://api.agify.io/?name=${name}`).then((res) => {
            setPredictedAge(res.data)
        })
    };



    return (
        <Box maxW='800px' mx='auto' p='4' display='flex' flexDirection='column' gap='12px'>
            <Box p='4' borderWidth='1px' borderColor='red.200' borderRadius='md' boxShadow='sm' bg='gray.600'>
                <Text textAlign='center' fontSize='lg' fontWeight='bold' mb='3'>Generate Cat Facts</Text>
                <Box display='flex' justifyContent='center' mb='3'>
                    <Button type="primary" onClick={fetchCatFacts}>Generate Cat Fact</Button>
                </Box>
                <Text whiteSpace='pre-wrap' wordBreak='break-word'>{catFact}</Text>
            </Box>

            <Box p='4' borderWidth='1px' borderColor='red.200' borderRadius='md' boxShadow='sm' bg='gray.600'>
                <Text textAlign='center' fontSize='lg' fontWeight='bold' mb='3'>Predict Age by Name</Text>
                <Box display='flex' alignItems='center' gap='8px' flexWrap='wrap' justifyContent='center' mb='3'>
                    <Input
                        placeholder="Name..."
                        maxW='260px'
                        onChange={(event) => {
                            setName(event.target.value);
                        }}
                    />
                    <Button onClick={fetchData}>Predict Age</Button>
                </Box>
                <Box display='flex' justifyContent='center' gap='12px' flexWrap='wrap'>
                    <Text><b>Name:</b> {predictedAge?.name ?? '-'}</Text>
                    <Text><b>Predicted Age:</b> {predictedAge?.age ?? '-'}</Text>
                    <Text><b>Count:</b> {predictedAge?.count ?? '-'}</Text>
                </Box>
            </Box>

            <Box p='4' borderWidth='1px' borderColor='red.200' borderRadius='md' boxShadow='sm' bg='gray.600'>
                <Text textAlign='center' fontSize='lg' fontWeight='bold' mb='3'>Generate Excuse</Text>
                <Box display='flex' flexWrap='wrap' gap='8px' justifyContent='center' mb='3'>
                    <Button onClick={() => fetchExcuse("party")}>Party</Button>
                    <Button onClick={() => fetchExcuse("family")}>Family</Button>
                    <Button onClick={() => fetchExcuse("office")}>Office</Button>
                    <Button onClick={() => fetchExcuse("college")}>College</Button>
                    <Button onClick={() => fetchExcuse("children")}>Children</Button>
                    <Button onClick={() => fetchExcuse("funny")}>Funny</Button>
                    <Button onClick={() => fetchExcuse("unbelievable")}>Unbelievable</Button>
                    <Button onClick={() => fetchExcuse("developers")}>Developers</Button>
                    <Button onClick={() => fetchExcuse("gaming")}>Gaming</Button>
                </Box>
                <Text whiteSpace='pre-wrap' wordBreak='break-word'>Excuse: {generatedExcuse}</Text>
            </Box>
        </Box>
    )
}

export default ApiTest