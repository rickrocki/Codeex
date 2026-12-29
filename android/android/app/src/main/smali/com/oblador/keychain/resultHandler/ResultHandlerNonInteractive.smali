.class public final Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/oblador/keychain/resultHandler/ResultHandler;


# instance fields
.field private decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

.field private encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

.field private error:Ljava/lang/Throwable;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public askAccessPermissions(Lcom/oblador/keychain/resultHandler/CryptoContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p1, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 5
    .line 6
    const-string v0, "Interactive mode required but unavailable."

    .line 7
    .line 8
    invoke-direct {p1, v0}, Lcom/oblador/keychain/exceptions/KeychainException;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-virtual {p0, v0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getError()Ljava/lang/Throwable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-object p0
.end method

.method public onDecrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->setDecryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->setError(Ljava/lang/Throwable;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onEncrypt(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->setEncryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->setError(Ljava/lang/Throwable;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public setDecryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setEncryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setError(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-void
.end method

.method public waitResult()V
    .locals 0

    .line 1
    return-void
.end method
