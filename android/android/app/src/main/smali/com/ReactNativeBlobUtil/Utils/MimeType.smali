.class public final Lcom/ReactNativeBlobUtil/Utils/MimeType;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;
    }
.end annotation


# static fields
.field public static final APPLICATION:Ljava/lang/String; = "application/*"

.field public static final AUDIO:Ljava/lang/String; = "audio/*"

.field public static final BINARY_FILE:Ljava/lang/String; = "application/octet-stream"

.field public static final CHEMICAL:Ljava/lang/String; = "chemical/*"

.field public static final Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

.field public static final FONT:Ljava/lang/String; = "font/*"

.field public static final IMAGE:Ljava/lang/String; = "image/*"

.field public static final MODEL:Ljava/lang/String; = "model/*"

.field public static final TEXT:Ljava/lang/String; = "text/*"

.field public static final UNKNOWN:Ljava/lang/String; = "*/*"

.field public static final VIDEO:Ljava/lang/String; = "video/*"


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 8
    .line 9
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

.method public static final getExtensionFromMimeType(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;->getExtensionFromMimeType(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getExtensionFromMimeTypeOrFileName(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;->getExtensionFromMimeTypeOrFileName(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getFullFileName(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;->getFullFileName(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getMimeTypeFromExtension(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Utils/MimeType;->Companion:Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/Utils/MimeType$Companion;->getMimeTypeFromExtension(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
