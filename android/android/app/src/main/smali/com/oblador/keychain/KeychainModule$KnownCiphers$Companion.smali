.class public final Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/oblador/keychain/KeychainModule$KnownCiphers;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# static fields
.field static final synthetic $$INSTANCE:Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;

.field public static final AES_CBC:Ljava/lang/String; = "KeystoreAESCBC"

.field public static final AES_GCM:Ljava/lang/String; = "KeystoreAESGCM"

.field public static final AES_GCM_NO_AUTH:Ljava/lang/String; = "KeystoreAESGCM_NoAuth"

.field public static final RSA:Ljava/lang/String; = "KeystoreRSAECB"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;->$$INSTANCE:Lcom/oblador/keychain/KeychainModule$KnownCiphers$Companion;

    .line 7
    .line 8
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
