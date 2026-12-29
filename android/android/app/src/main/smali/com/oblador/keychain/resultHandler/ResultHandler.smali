.class public interface abstract Lcom/oblador/keychain/resultHandler/ResultHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public abstract askAccessPermissions(Lcom/oblador/keychain/resultHandler/CryptoContext;)V
.end method

.method public abstract getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;
.end method

.method public abstract getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;
.end method

.method public abstract getError()Ljava/lang/Throwable;
.end method

.method public abstract onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V
.end method

.method public abstract onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V
.end method

.method public abstract waitResult()V
.end method
