.class public final Lri;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/security/Signature;

.field public final b:Ljavax/crypto/Cipher;

.field public final c:Ljavax/crypto/Mac;

.field public final d:Landroid/security/identity/IdentityCredential;


# direct methods
.method public constructor <init>(Ljavax/crypto/Cipher;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Lri;->a:Ljava/security/Signature;

    .line 6
    .line 7
    iput-object p1, p0, Lri;->b:Ljavax/crypto/Cipher;

    .line 8
    .line 9
    iput-object v0, p0, Lri;->c:Ljavax/crypto/Mac;

    .line 10
    .line 11
    iput-object v0, p0, Lri;->d:Landroid/security/identity/IdentityCredential;

    .line 12
    .line 13
    return-void
.end method
