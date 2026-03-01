-- CreateTable
CREATE TABLE "Invoice" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "num_cliente" TEXT NOT NULL,
    "mes_referencia" TEXT NOT NULL,
    "energia_eletrica_kwh" REAL NOT NULL,
    "energia_eletrica_valor" REAL NOT NULL,
    "energia_sceee_kwh" REAL NOT NULL,
    "energia_sceee_valor" REAL NOT NULL,
    "energia_compensada_kwh" REAL NOT NULL,
    "energia_compensada_valor" REAL NOT NULL,
    "contrib_ilum_publica_valor" REAL NOT NULL,
    "consumo_energia_eletrica_kwh" REAL NOT NULL,
    "energia_compensada_kwh_total" REAL NOT NULL,
    "valor_total_sem_gd" REAL NOT NULL,
    "economia_gd" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
