.class public interface abstract Lcom/oblador/keychain/PrefsStorageBase;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/oblador/keychain/PrefsStorageBase$Companion;,
        Lcom/oblador/keychain/PrefsStorageBase$DefaultImpls;,
        Lcom/oblador/keychain/PrefsStorageBase$ResultSet;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

.field public static final KEYCHAIN_DATA:Ljava/lang/String; = "RN_KEYCHAIN"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/oblador/keychain/PrefsStorageBase$Companion;->$$INSTANCE:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/oblador/keychain/PrefsStorageBase;->Companion:Lcom/oblador/keychain/PrefsStorageBase$Companion;

    .line 4
    .line 5
    return-void
.end method

.method public static synthetic storeEncryptedEntry$default(Lcom/oblador/keychain/PrefsStorageBase;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;ILjava/lang/Object;)V
    .locals 1

    .line 1
    if-nez p6, :cond_2

    .line 2
    .line 3
    and-int/lit8 p6, p5, 0x4

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p6, :cond_0

    .line 7
    .line 8
    move-object p3, v0

    .line 9
    :cond_0
    and-int/lit8 p5, p5, 0x8

    .line 10
    .line 11
    if-eqz p5, :cond_1

    .line 12
    .line 13
    move-object p4, v0

    .line 14
    :cond_1
    invoke-interface {p0, p1, p2, p3, p4}, Lcom/oblador/keychain/PrefsStorageBase;->storeEncryptedEntry(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_2
    const-string p0, "Super calls with default arguments not supported in this target, function: storeEncryptedEntry"

    .line 19
    .line 20
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public abstract getAllServices()Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;
.end method

.method public abstract getInternetServers(Z)Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(Z)",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getUsedCipherNames()Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end method

.method public abstract removeEntry(Ljava/lang/String;)V
.end method

.method public abstract storeEncryptedEntry(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;)V
.end method
