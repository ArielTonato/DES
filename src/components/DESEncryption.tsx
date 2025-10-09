import { useState } from 'react';
import { encrypt, getSpecialCharacter, type EncryptionResult } from '../utils/desAlgorithm';
import './DESEncryption.css';

export default function DESEncryption() {
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [selectedSubkey, setSelectedSubkey] = useState(14); // Índice 14 = Subclave 15
  const [result, setResult] = useState<EncryptionResult | null>(null);
  const [showSubkeys, setShowSubkeys] = useState(false);

  const handleEncrypt = () => {
    if (!text || !key) {
      alert('Por favor ingresa el texto y la clave');
      return;
    }
    
    try {
      const encryptionResult = encrypt(text, key, selectedSubkey);
      setResult(encryptionResult);
    } catch (error) {
      console.error('Error al cifrar:', error);
      alert('Ocurrió un error al cifrar');
    }
  };

  const formatBinaryWithSpaces = (binary: string, groupSize: number = 8) => {
    const groups = [];
    for (let i = 0; i < binary.length; i += groupSize) {
      groups.push(binary.substring(i, i + groupSize));
    }
    return groups.join(' ');
  };

  const formatBinaryInGroups = (binary: string, groupSize: number = 6) => {
    const groups = [];
    for (let i = 0; i < binary.length; i += groupSize) {
      groups.push(binary.substring(i, i + groupSize));
    }
    return groups;
  };

  return (
    <div className="des-container">
      <div className="input-section">
        <div className="input-group">
          <label htmlFor="text">Texto a cifrar (máx 8 caracteres):</label>
          <input
            id="text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ejemplo: karenpaz"
            maxLength={8}
          />
        </div>

        <div className="input-group">
          <label htmlFor="key">Clave (máx 8 caracteres):</label>
          <input
            id="key"
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Ejemplo: PAZKAREN"
            maxLength={8}
          />
        </div>

        <div className="input-group">
          <label htmlFor="subkey">Subclave a usar (1-16):</label>
          <select
            id="subkey"
            value={selectedSubkey}
            onChange={(e) => setSelectedSubkey(Number(e.target.value))}
          >
            {Array.from({ length: 16 }, (_, i) => (
              <option key={i} value={i}>
                Subclave {i + 1}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleEncrypt} className="encrypt-button">
          Cifrar
        </button>
      </div>

      {result && (
        <div className="results-section">
          <h2>Resultados del Cifrado</h2>

          {/* Matriz de texto */}
          <section className="result-block">
            <h3>1. Matriz de Texto (8x8)</h3>
            <div className="matrix-container">
              <table className="binary-matrix">
                <thead>
                  <tr>
                    <th>Letra</th>
                    {[...Array(8)].map((_, i) => (
                      <th key={i}>b{i}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.textMatrix.map((row, i) => (
                    <tr key={i}>
                      <td className="char-label">{text[i] || '\\0'}</td>
                      {row.map((bit, j) => (
                        <td key={j}>{bit}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* L0 y R0 */}
          <section className="result-block">
            <h3>2. L0 y R0</h3>
            <div className="binary-display">
              <p><strong>L0 (columnas impares desde abajo):</strong></p>
              <code>{formatBinaryWithSpaces(result.l0)}</code>
            </div>
            <div className="binary-display">
              <p><strong>R0 (columnas pares desde abajo):</strong></p>
              <code>{formatBinaryWithSpaces(result.r0)}</code>
            </div>
          </section>

          {/* PE0 */}
          <section className="result-block">
            <h3>3. Matriz PE0 (Expansión de R0)</h3>
            <table className="binary-matrix">
              <tbody>
                {result.pe0.map((row, i) => (
                  <tr key={i}>
                    {row.map((bit, j) => (
                      <td key={j}>{bit}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Matriz de clave */}
          <section className="result-block">
            <h3>4. Matriz de Clave (8 bits completos)</h3>
            <table className="binary-matrix">
              <thead>
                <tr>
                  <th>Letra</th>
                  {[...Array(8)].map((_, i) => (
                    <th key={i}>b{i + 1}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.keyMatrix.map((row, i) => (
                  <tr key={i}>
                    <td className="char-label">{key[i] || '\\0'}</td>
                    {row.map((bit, j) => (
                      <td key={j}>{bit}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="result-info" style={{marginTop: '10px', fontSize: '14px'}}>
              Total: 64 bits (8 bits × 8 caracteres). Esta matriz completa se usa para aplicar PC1.
            </p>
          </section>

          {/* PC1 */}
          <section className="result-block">
            <h3>5. Matriz PC1 (Permutación de Clave)</h3>
            <table className="binary-matrix">
              <thead>
                <tr>
                  <th>Fila</th>
                  {[...Array(7)].map((_, i) => (
                    <th key={i}>b{i + 1}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.pc1.map((row, i) => (
                  <tr key={i}>
                    <td className="char-label">{i + 1}</td>
                    {row.map((bit, j) => (
                      <td key={j}>{bit !== undefined ? bit : '?'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="binary-display">
              <p><strong>PC1 en línea (56 bits):</strong></p>
              <code>{result.pc1.flat().join('')}</code>
            </div>
          </section>

          {/* C y D */}
          <section className="result-block">
            <h3>6. C y D (28 bits cada uno)</h3>
            <div className="binary-display">
              <p><strong>C:</strong></p>
              <code>{formatBinaryWithSpaces(result.c, 7)}</code>
            </div>
            <div className="binary-display">
              <p><strong>D:</strong></p>
              <code>{formatBinaryWithSpaces(result.d, 7)}</code>
            </div>
          </section>

          {/* Subclaves */}
          <section className="result-block">
            <h3>7. Subclaves Generadas</h3>
            <button 
              onClick={() => setShowSubkeys(!showSubkeys)}
              className="toggle-button"
            >
              {showSubkeys ? 'Ocultar' : 'Mostrar'} todas las subclaves
            </button>
            
            {showSubkeys && (
              <div className="subkeys-list">
                {result.subkeys.map((subkey, i) => (
                  <div key={i} className={`subkey-item ${i === selectedSubkey ? 'selected' : ''}`}>
                    <h4>Subclave {i + 1}</h4>
                    <p><strong>C{i + 1}:</strong> <code>{formatBinaryWithSpaces(subkey.c, 7)}</code></p>
                    <p><strong>D{i + 1}:</strong> <code>{formatBinaryWithSpaces(subkey.d, 7)}</code></p>
                  </div>
                ))}
              </div>
            )}
            
            <div className="selected-subkey">
              <h4>Subclave Seleccionada: {selectedSubkey + 1}</h4>
              <p><strong>C{selectedSubkey + 1}:</strong> <code>{formatBinaryWithSpaces(result.subkeys[selectedSubkey].c, 7)}</code></p>
              <p><strong>D{selectedSubkey + 1}:</strong> <code>{formatBinaryWithSpaces(result.subkeys[selectedSubkey].d, 7)}</code></p>
            </div>
          </section>

          {/* PC2 */}
          <section className="result-block">
            <h3>8. Matriz PC2 (Permutación de Subclave)</h3>
            <table className="binary-matrix">
              <tbody>
                {result.pc2.map((row, i) => (
                  <tr key={i}>
                    {row.map((bit, j) => (
                      <td key={j}>{bit}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* XOR */}
          <section className="result-block">
            <h3>9. Operación XOR</h3>
            <div className="xor-display">
              <div className="binary-display">
                <p><strong>PE0 (flat):</strong></p>
                <code>{formatBinaryInGroups(result.pe0Flat).join(' ')}</code>
              </div>
              <div className="binary-display">
                <p><strong>PC2 (flat):</strong></p>
                <code>{formatBinaryInGroups(result.pc2Flat).join(' ')}</code>
              </div>
              <div className="binary-display xor-result">
                <p><strong>XOR Resultado:</strong></p>
                <code>{formatBinaryInGroups(result.xorResult).join(' ')}</code>
              </div>
            </div>
          </section>

          {/* Filas y Columnas */}
          <section className="result-block">
            <h3>10. Extracción de Filas y Columnas</h3>
            <div className="rows-cols-display">
              {result.rowsAndCols.map((item, i) => (
                <div key={i} className="row-col-item">
                  <p><strong>Bloque {i + 1}:</strong></p>
                  <p>Fila: {item.row} (binario: {item.row.toString(2).padStart(2, '0')})</p>
                  <p>Columna: {item.col} (binario: {item.col.toString(2).padStart(4, '0')})</p>
                </div>
              ))}
            </div>
          </section>

          {/* S-Boxes */}
          <section className="result-block">
            <h3>11. Resultados de S-Boxes</h3>
            <div className="sbox-results">
              {result.sboxResults.map((value, i) => (
                <div key={i} className="sbox-item">
                  <p><strong>S{i + 1}[{result.rowsAndCols[i].row}][{result.rowsAndCols[i].col}] = {value}</strong></p>
                  <p>Binario: {value.toString(2).padStart(4, '0')}</p>
                  <p className="special-char">Carácter: <span style={{fontSize: '24px', fontWeight: 'bold'}}>{getSpecialCharacter(value)}</span></p>
                </div>
              ))}
            </div>
          </section>

          {/* Resultado Final */}
          <section className="result-block final-result">
            <h3>12. Resultado Final (32 bits)</h3>
            <div className="binary-display">
              <code className="final-binary">{formatBinaryWithSpaces(result.finalBinary, 4)}</code>
            </div>
            <p className="result-info">
              Este es el resultado después de aplicar los S-Boxes y convertir a binario de 4 bits cada uno.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
