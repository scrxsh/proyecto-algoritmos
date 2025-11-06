from django.http import JsonResponse
import polars as pl
import os

# Carga el archivo CSV una sola vez al iniciar el servidor
ARCHIVO_PATH = os.path.join(os.path.dirname(__file__), '..', 'cedulas_simuladas_total.csv')
archivo = pl.read_csv(ARCHIVO_PATH)

def buscar_cedula(request, numero):
    lista = archivo["cedula"].cast(pl.Utf8).to_list()
    encontrado = numero in lista

    if encontrado:
        resultado = archivo.filter(pl.col("cedula").cast(pl.Utf8) == numero)
        return JsonResponse({
            "encontrado": True,
            "datos": resultado.to_dicts()
        })
    else:
        return JsonResponse({
            "encontrado": False,
            "mensaje": f"La cédula {numero} no está en el archivo."
        })
