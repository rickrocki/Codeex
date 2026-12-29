.class public final Lcom/ReactNativeBlobUtil/Utils/FileDescription;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public mimeType:Ljava/lang/String;

.field public name:Ljava/lang/String;

.field public partentFolder:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->name:Ljava/lang/String;

    .line 5
    .line 6
    if-nez p3, :cond_0

    .line 7
    .line 8
    const-string p3, ""

    .line 9
    .line 10
    :cond_0
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->partentFolder:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->mimeType:Ljava/lang/String;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final getFullPath()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->partentFolder:Ljava/lang/String;

    .line 2
    .line 3
    sget-object v1, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->name:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Utils/FileDescription;->mimeType:Ljava/lang/String;

    .line 8
    .line 9
    invoke-virtual {v1, v2, p0}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;->getFullFileName(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    const-string v1, "/"

    .line 14
    .line 15
    invoke-static {v0, v1, p0}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
