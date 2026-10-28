export default function SearchBar({
  username,
  onUsernameChange,
  onSearch,
  loading,
}) {
  return (
    <>
      <div className="caixa-input">
        <h1>Pesquisa de Avatar Habbo</h1>
        <p>Digite o nome do Habbo:</p>
        <input
          type="text"
          id="habboInput"
          placeholder="Ex: NomeDoHabbo"
          value={username}
          onChange={(event) => onUsernameChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSearch();
          }}
        />
        <br />
        <button
          className="btn btn-primary"
          id="btnSearchUser"
          type="button"
          disabled={loading}
          onClick={onSearch}
        >
          {loading ? (
            <l-square size="25" stroke="3" speed="1.2" color="white" />
          ) : (
            'Buscar Avatar'
          )}
        </button>
      </div>
      <br />
    </>
  );
}
