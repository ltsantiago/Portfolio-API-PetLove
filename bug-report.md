# Modelo de relatório de bugs

Os blocos abaixo seguem o padrão solicitado. Os exemplos são ilustrativos.

---

### 🐞 Relatório de Defeito

**Título:**  
Resposta 500 ao enviar `idade` como string no JSON

**Endpoint:**  
POST `/pets`

**Descrição:**  
Em versões hipotéticas sem validação de tipo, o servidor poderia propagar erro não tratado ao receber `idade` como string.

**Passos para reproduzir:**

1. Acessar endpoint `POST /pets`
2. Enviar payload com `"idade": "3"` e demais campos válidos
3. Observar código HTTP e corpo da resposta

---

### ✅ Resultado Esperado

Status **400** com mensagem em português indicando que `idade` deve ser numérica.

---

### ❌ Resultado Atual

Status **500** com mensagem genérica de erro interno.

---

### ⚠️ Severidade:

Média

---

### 📌 Evidência:

```http
HTTP/1.1 500 Internal Server Error

{"mensagem":"Erro interno do servidor."}
```

---

