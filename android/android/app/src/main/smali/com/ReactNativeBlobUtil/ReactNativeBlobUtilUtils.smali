.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;
    }
.end annotation


# static fields
.field private static final BASE64_ALPHABET:Ltc2;

.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

.field private static final SCHEME:Ltc2;

.field public static sharedTrustManager:Ljavax/net/ssl/X509TrustManager;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 8
    .line 9
    new-instance v0, Ltc2;

    .line 10
    .line 11
    const-string v1, "\\w+\\:.*"

    .line 12
    .line 13
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->SCHEME:Ltc2;

    .line 17
    .line 18
    new-instance v0, Ltc2;

    .line 19
    .line 20
    const-string v1, "[A-Za-z0-9+/=\\s]*"

    .line 21
    .line 22
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->BASE64_ALPHABET:Ltc2;

    .line 26
    .line 27
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getBASE64_ALPHABET$cp()Ltc2;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->BASE64_ALPHABET:Ltc2;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getSCHEME$cp()Ltc2;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->SCHEME:Ltc2;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final decodePercent(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->decodePercent(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final emitWarningEvent(Ljava/lang/String;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final getCustomCACertOkHttpClient(Loy1;Landroid/content/Context;Ljava/util/List;ZLjava/util/List;)Lny1;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Loy1;",
            "Landroid/content/Context;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;Z",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)",
            "Lny1;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-object v3, p2

    .line 6
    move v4, p3

    .line 7
    move-object v5, p4

    .line 8
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getCustomCACertOkHttpClient(Loy1;Landroid/content/Context;Ljava/util/List;ZLjava/util/List;)Lny1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public static final getMD5(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getMD5(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getUnsafeOkHttpClient(Loy1;)Lny1;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getUnsafeOkHttpClient(Loy1;)Lny1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final isAsset(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isAsset(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final isContentUri(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isContentUri(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final isResource(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isResource(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final isSafeExtension(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isSafeExtension(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final normalizePath(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final pickedUriRefusal(Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->pickedUriRefusal(Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
