.class public final Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "IV"
.end annotation


# static fields
.field public static final INSTANCE:Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;

.field public static final IV_LENGTH:I = 0x10

.field private static final decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

.field private static final encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->INSTANCE:Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;

    .line 7
    .line 8
    new-instance v0, Lkk;

    .line 9
    .line 10
    const/16 v1, 0xb

    .line 11
    .line 12
    invoke-direct {v0, v1}, Lkk;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;

    .line 16
    .line 17
    new-instance v0, Lkk;

    .line 18
    .line 19
    const/16 v1, 0xc

    .line 20
    .line 21
    invoke-direct {v0, v1}, Lkk;-><init>(B)V

    .line 22
    .line 23
    .line 24
    sput-object v0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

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

.method public static synthetic a(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->decrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->encrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final decrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/InputStream;)V
    .locals 3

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
    const/16 v0, 0x10

    .line 11
    .line 12
    new-array v1, v0, [B

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    invoke-virtual {p2, v1, v2, v0}, Ljava/io/InputStream;->read([BII)I

    .line 16
    .line 17
    .line 18
    move-result p2

    .line 19
    if-ne p2, v0, :cond_0

    .line 20
    .line 21
    new-instance p2, Ljavax/crypto/spec/IvParameterSpec;

    .line 22
    .line 23
    invoke-direct {p2, v1}, Ljavax/crypto/spec/IvParameterSpec;-><init>([B)V

    .line 24
    .line 25
    .line 26
    const/4 v0, 0x2

    .line 27
    invoke-virtual {p0, v0, p1, p2}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;Ljava/security/spec/AlgorithmParameterSpec;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    const-string p0, "Input stream has insufficient data."

    .line 32
    .line 33
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private static final encrypt$lambda$0(Ljavax/crypto/Cipher;Ljava/security/Key;Ljava/io/OutputStream;)V
    .locals 1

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
    const/4 v0, 0x1

    .line 11
    invoke-virtual {p0, v0, p1}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Ljavax/crypto/Cipher;->getIV()[B

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    const/4 p1, 0x0

    .line 19
    array-length v0, p0

    .line 20
    invoke-virtual {p2, p0, p1, v0}, Ljava/io/OutputStream;->write([BII)V

    .line 21
    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final getDecrypt()Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;
    .locals 0

    .line 1
    sget-object p0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->decrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$DecryptBytesHandler;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEncrypt()Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;
    .locals 0

    .line 1
    sget-object p0, Lcom/oblador/keychain/cipherStorage/CipherStorageKeystoreAesCbc$IV;->encrypt:Lcom/oblador/keychain/cipherStorage/CipherStorageBase$EncryptStringHandler;

    .line 2
    .line 3
    return-object p0
.end method
