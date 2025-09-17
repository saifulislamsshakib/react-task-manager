export const noteAddToList = (noteList, noteTitle, setNoteList) => {
    const insertList = {
        id: Date.now() + "",
        title: noteTitle,
        present: false,
        date: new Date().toLocaleString(),
    };
    setNoteList([...noteList, insertList]);
};

export const handleDelete = (noteList, setNoteList, listId) => {
    const noteToDelete = noteList.find((item) => item.id === listId);
    if (noteToDelete.present) {
        const deleteOne = noteList.filter((item) => item.id !== listId);
        setNoteList(deleteOne);
    } else {
        alert("Please complete your task before deleting it.");
    }
};

export const handleTogglePresent = (noteList, setNoteList, id) => {
    const checkedList = noteList.map((item) => {
        if (item.id === id) {
            return { ...item, present: !item.present };
        }
        return item;
    });
    setNoteList(checkedList);
};

export const handleUpdateafterEdit = (noteList, setNoteList, editAvleMood, noteTitle, seteditMood, seteditAvleMood) => {
    const updated = noteList.map((item) => {
        if (item.id === editAvleMood.id) {
            return { ...item, title: noteTitle, date: new Date().toLocaleString() };
        }
        return item;
    });
    setNoteList(updated);
    seteditMood(false);
    seteditAvleMood(null);
};
