.class public final Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;
.super Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/oblador/keychain/resultHandler/ResultHandler;


# instance fields
.field private decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

.field private didFailBiometric:Z

.field private encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

.field private error:Ljava/lang/Throwable;

.field private presentedPrompt:Lti;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, p2, p3}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public static synthetic b(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->retryAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->startAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final cancelPresentedAuthentication()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getLOG_TAG()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "Cancelling authentication"

    .line 6
    .line 7
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 11
    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const/4 v1, 0x0

    .line 16
    :try_start_0
    invoke-virtual {v0}, Lti;->a()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :catch_0
    move-exception v0

    .line 21
    :try_start_1
    invoke-virtual {v0}, Ljava/lang/Throwable;->printStackTrace()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    .line 24
    :goto_0
    iput-object v1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 25
    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception v0

    .line 28
    iput-object v1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 29
    .line 30
    throw v0
.end method

.method private static final retryAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->retryAuthentication()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final startAuthentication$lambda$0(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->startAuthentication()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public getDecryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getEncryptionResult()Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-object p0
.end method

.method public getError()Ljava/lang/Throwable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-object p0
.end method

.method public onAuthenticationError(ILjava/lang/CharSequence;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->didFailBiometric:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x0

    .line 9
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 10
    .line 11
    const/4 p1, 0x0

    .line 12
    iput-boolean p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->didFailBiometric:Z

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->retryAuthentication()V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-super {p0, p1, p2}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onAuthenticationError(ILjava/lang/CharSequence;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public onAuthenticationFailed()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getLOG_TAG()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "Authentication failed: biometric not recognized."

    .line 6
    .line 7
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    const/4 v0, 0x1

    .line 15
    iput-boolean v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->didFailBiometric:Z

    .line 16
    .line 17
    invoke-direct {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->cancelPresentedAuthentication()V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method

.method public onAuthenticationSucceeded(Lqi;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    iput-boolean v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->didFailBiometric:Z

    .line 9
    .line 10
    invoke-super {p0, p1}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->onAuthenticationSucceeded(Lqi;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final retryAuthentication()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getLOG_TAG()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "Retrying biometric authentication."

    .line 6
    .line 7
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getCurrentActivity()Landroidx/fragment/app/r;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-virtual {v2}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-nez v1, :cond_0

    .line 31
    .line 32
    const-wide/16 v1, 0x64

    .line 33
    .line 34
    :try_start_0
    invoke-static {v1, v2}, Ljava/lang/Thread;->sleep(J)V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 35
    .line 36
    .line 37
    :catch_0
    new-instance v1, Ldf2;

    .line 38
    .line 39
    const/4 v2, 0x0

    .line 40
    invoke-direct {v1, p0, v2}, Ldf2;-><init>(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;B)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_0
    invoke-virtual {p0, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->authenticateWithPrompt(Landroidx/fragment/app/r;)Lti;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    iput-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 52
    .line 53
    return-void
.end method

.method public setDecryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->decryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setEncryptionResult(Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->encryptionResult:Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 2
    .line 3
    return-void
.end method

.method public setError(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->error:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-void
.end method

.method public startAuthentication()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->getCurrentActivity()Landroidx/fragment/app/r;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-virtual {v2}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_0

    .line 22
    .line 23
    new-instance v1, Ldf2;

    .line 24
    .line 25
    const/4 v2, 0x1

    .line 26
    invoke-direct {v1, p0, v2}, Ldf2;-><init>(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;B)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->waitResult()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    invoke-virtual {p0, v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->authenticateWithPrompt(Landroidx/fragment/app/r;)Lti;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    iput-object v0, p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;->presentedPrompt:Lti;

    .line 41
    .line 42
    return-void
.end method
