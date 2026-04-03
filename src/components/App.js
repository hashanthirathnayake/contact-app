import React, {useState, useEffect, useRef} from "react";
// import { uuidv4 } from 'uuidv4';
import { v4 as uuidv4 } from 'uuid';
import './App.css';
import Header from "./Header";
import AddContact from "./AddContact";
import ContactList from "./ContactList";

function App() {
const LOCAL_STORAGE_KEY="contacts";

const [contacts, setContacts]=useState([]);
const isInitialLoad = useRef(true); // 👈 track first render

// const addContactHandler =(contact)=>{
//   console.log(contact);
//   setContacts([...contacts,{ id: uuidv4(), ...contact}]);

//  };


//updae to fix the refresh page content issue
const addContactHandler = (contact) => {
  const newContact = { id: uuidv4(), ...contact };
  setContacts((prevContacts) => [...prevContacts, newContact]);
};



 const removeContactHandler =(id)=>{
  const newContactList =contacts.filter((contact) => {
    return contact.id !==id;
  });

  setContacts(newContactList);
 };


 
//  useEffect(() =>{
//   const retrieveContacts= JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
//   if(retrieveContacts) setContacts(retrieveContacts);
//  }, []);

//add a fixd code searching from web
// useEffect(() => {
//   const retrieveContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
//   setContacts(retrieveContacts);
// }, []);

// Load contacts from localStorage on mount
useEffect(() => {
  const storedContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  if (storedContacts) {
    setContacts(storedContacts);
  }
}, []);


//  useEffect(() =>{
//   localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
//  }, [contacts]);

 // SAVE: skips the very first render, then saves on every contacts change
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false; // skip save on first render
      return;
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);


  return (
    <div className="ui container">
    <Header/>
    <AddContact addContactHandler={addContactHandler}/>
    <ContactList contacts ={contacts} getContactId={removeContactHandler}/>

    
    </div>
  );
}

export default App;



