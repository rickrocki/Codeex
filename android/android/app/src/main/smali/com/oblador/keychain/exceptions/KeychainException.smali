.class public final Lcom/oblador/keychain/exceptions/KeychainException;
.super Ljava/security/GeneralSecurityException;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final errorCode:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;)V
    .locals 0

    .line 27
    invoke-direct {p0, p1}, Ljava/security/GeneralSecurityException;-><init>(Ljava/lang/String;)V

    .line 28
    const-string p1, "E_INTERNAL_ERROR"

    iput-object p1, p0, Lcom/oblador/keychain/exceptions/KeychainException;->errorCode:Ljava/lang/String;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    invoke-direct {p0, p1}, Ljava/security/GeneralSecurityException;-><init>(Ljava/lang/String;)V

    .line 26
    iput-object p2, p0, Lcom/oblador/keychain/exceptions/KeychainException;->errorCode:Ljava/lang/String;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/security/GeneralSecurityException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 2
    .line 3
    .line 4
    instance-of p1, p2, Landroid/security/keystore/KeyPermanentlyInvalidatedException;

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    const-string p1, "E_AUTH_INVALIDATED"

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    instance-of p1, p2, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 12
    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    check-cast p2, Lcom/oblador/keychain/exceptions/KeychainException;

    .line 16
    .line 17
    iget-object p1, p2, Lcom/oblador/keychain/exceptions/KeychainException;->errorCode:Ljava/lang/String;

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_1
    const-string p1, "E_INTERNAL_ERROR"

    .line 21
    .line 22
    :goto_0
    iput-object p1, p0, Lcom/oblador/keychain/exceptions/KeychainException;->errorCode:Ljava/lang/String;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final getErrorCode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/exceptions/KeychainException;->errorCode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
