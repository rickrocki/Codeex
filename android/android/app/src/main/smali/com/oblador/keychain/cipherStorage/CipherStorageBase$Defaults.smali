.class public final Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/oblador/keychain/cipherStorage/CipherStorageBase;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Defaults"
.end annotation


# static fields
.field public static final INSTANCE:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;

.field private static final decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

.field private static final encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->INSTANCE:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;

    .line 7
    .line 8
    new-instance v0, Lkk;

    .line 9
    .line 10
    const/16 v1, 0x9

    .line 11
    .line 12
    invoke-direct {v0, v1}, Lkk;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;

    .line 16
    .line 17
    new-instance v0, Lkk;

    .line 18
    .line 19
    const/16 v1, 0xa

    .line 20
    .line 21
    invoke-direct {v0, v1}, Lkk;-><init>(B)V

    .line 22
    .line 23
    .line 24
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

    .line 25
    .line 26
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

.method public static synthetic a(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->encrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->decrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final decrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 p2, 0x2

    .line 11
    invoke-virtual {p0, p2, p1}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private static final encrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 p2, 0x1

    .line 11
    invoke-virtual {p0, p2, p1}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final getDecrypt()Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;
    .locals 0

    .line 1
    sget-object p0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEncrypt()Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;
    .locals 0

    .line 1
    sget-object p0, Lcom/oblador/keychain/cipherStorage/CipherStorageBase$Defaults;->encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;

    .line 2
    .line 3
    return-object p0
.end method
