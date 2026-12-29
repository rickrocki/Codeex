.class public final Lcom/oblador/keychain/PrefsStorageBase$ResultSet;
.super Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/oblador/keychain/PrefsStorageBase;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "ResultSet"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult<",
        "[B>;"
    }
.end annotation


# instance fields
.field private final authenticators:Ljava/lang/Integer;

.field public final cipherStorageName:Ljava/lang/String;
    .annotation runtime Lcom/oblador/keychain/KeychainModule$KnownCiphers;
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/lang/String;[B[BLjava/lang/Integer;)V
    .locals 0
    .param p1    # Ljava/lang/String;
        .annotation runtime Lcom/oblador/keychain/KeychainModule$KnownCiphers;
        .end annotation
    .end param

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p2, p3}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->cipherStorageName:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p4, p0, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->authenticators:Ljava/lang/Integer;

    .line 10
    .line 11
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;[B[BLjava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p5, 0x8

    if-eqz p5, :cond_0

    const/4 p4, 0x0

    .line 12
    :cond_0
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;-><init>(Ljava/lang/String;[B[BLjava/lang/Integer;)V

    return-void
.end method


# virtual methods
.method public final getAuthenticators()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->authenticators:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method
