.class public final Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;

.field private static final ONE_PLUS_BRAND:Ljava/lang/String; = "oneplus"

.field private static final ONE_PLUS_MODELS_WITHOUT_BIOMETRIC_BUG:[Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 1
    new-instance v0, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->INSTANCE:Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;

    .line 7
    .line 8
    const-string v14, "ONEPLUS A6000"

    .line 9
    .line 10
    const-string v15, "ONEPLUS A6003"

    .line 11
    .line 12
    const-string v1, "A0001"

    .line 13
    .line 14
    const-string v2, "ONE A2001"

    .line 15
    .line 16
    const-string v3, "ONE A2003"

    .line 17
    .line 18
    const-string v4, "ONE A2005"

    .line 19
    .line 20
    const-string v5, "ONE E1001"

    .line 21
    .line 22
    const-string v6, "ONE E1003"

    .line 23
    .line 24
    const-string v7, "ONE E1005"

    .line 25
    .line 26
    const-string v8, "ONEPLUS A3000"

    .line 27
    .line 28
    const-string v9, "ONEPLUS SM-A3000"

    .line 29
    .line 30
    const-string v10, "ONEPLUS A3003"

    .line 31
    .line 32
    const-string v11, "ONEPLUS A3010"

    .line 33
    .line 34
    const-string v12, "ONEPLUS A5000"

    .line 35
    .line 36
    const-string v13, "ONEPLUS A5010"

    .line 37
    .line 38
    filled-new-array/range {v1 .. v15}, [Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    sput-object v0, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->ONE_PLUS_MODELS_WITHOUT_BIOMETRIC_BUG:[Ljava/lang/String;

    .line 43
    .line 44
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final hasOnePlusBiometricBug()Z
    .locals 1

    .line 1
    sget-object p0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 2
    .line 3
    const-string v0, "oneplus"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object p0, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->ONE_PLUS_MODELS_WITHOUT_BIOMETRIC_BUG:[Ljava/lang/String;

    .line 12
    .line 13
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 14
    .line 15
    invoke-static {p0, v0}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return p0
.end method


# virtual methods
.method public final getHandler(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)Lcom/oblador/keychain/resultHandler/ResultHandler;
    .locals 1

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
    invoke-interface {p2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->isAuthSupported()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    invoke-direct {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerProvider;->hasOnePlusBiometricBug()Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    new-instance p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;

    .line 23
    .line 24
    invoke-direct {p0, p1, p2, p3}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometricManualRetry;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)V

    .line 25
    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_0
    new-instance p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;

    .line 29
    .line 30
    invoke-direct {p0, p1, p2, p3}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lsi;)V

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_1
    new-instance p0, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;

    .line 35
    .line 36
    invoke-direct {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerNonInteractive;-><init>()V

    .line 37
    .line 38
    .line 39
    return-object p0
.end method
