import axios from 'axios';

const backEndURL = 'http://localhost:3001/vocabs';

export const viewAllWords = async () =>{
    try{ 
        const resoponse = await axios.get(backEndURL);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error fetching all words:', error);
        return null;
    }
}

export const viewWordsById = async (id) =>{
    try{ 
        const resoponse = await axios.get(backEndURL + '/' + id);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error fetching word by ID:', error);
        return null;
    }
}

export const addNewWord = async (word) =>{
    try{ 
        const resoponse = await axios.post(backEndURL, word);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error adding new word:', error);
        return null;
    }
}

export const editWord = async (id,word) =>{
    try{ 
        const resoponse = await axios.put(backEndURL + '/' + id , word);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error editing word:', error);
        return null;
    }
}

export const deleteWord = async (id) =>{
    try{ 
        const resoponse = await axios.delete(backEndURL + '/' + id);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error deleting word:', error);
        return null;
    }
}

export const searchWord = async (id) =>{
    try{ 
        const resoponse = await axios.get(backEndURL + '/' + id);
        return resoponse.data;
    }
    catch (error) {
        console.error('Error searching word:', error);
        return null;
    }
}