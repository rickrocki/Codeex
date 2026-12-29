.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final CONTENT_PREFIX:Ljava/lang/String; = "ReactNativeBlobUtil-content://"

.field public static final DATA_ENCODE_URI:Ljava/lang/String; = "uri"

.field public static final EVENT_FILESYSTEM:Ljava/lang/String; = "ReactNativeBlobUtilFilesystem"

.field public static final EVENT_HTTP_STATE:Ljava/lang/String; = "ReactNativeBlobUtilState"

.field public static final EVENT_MESSAGE:Ljava/lang/String; = "ReactNativeBlobUtilMessage"

.field public static final EVENT_PROGRESS:Ljava/lang/String; = "ReactNativeBlobUtilProgress"

.field public static final EVENT_UPLOAD_PROGRESS:Ljava/lang/String; = "ReactNativeBlobUtilProgress-upload"

.field public static final FILE_PREFIX:Ljava/lang/String; = "ReactNativeBlobUtil-file://"

.field public static final FILE_PREFIX_BUNDLE_ASSET:Ljava/lang/String; = "bundle-assets://"

.field public static final FILE_PREFIX_BUNDLE_RESOURCE:Ljava/lang/String; = "bundle-res://"

.field public static final FILE_PREFIX_CONTENT:Ljava/lang/String; = "content://"

.field public static final GET_CONTENT_INTENT:I = 0x1863c

.field public static final INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;

.field public static final RNFB_RESPONSE_BASE64:Ljava/lang/String; = "base64"

.field public static final RNFB_RESPONSE_PATH:Ljava/lang/String; = "path"

.field public static final RNFB_RESPONSE_UTF8:Ljava/lang/String; = "utf8"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConst;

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
