useEffect(() => {
  const fetchTodos = async () => {
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      );
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchTodos();
}, []);