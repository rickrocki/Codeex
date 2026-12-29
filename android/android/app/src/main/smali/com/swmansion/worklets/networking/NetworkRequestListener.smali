.class public final Lcom/swmansion/worklets/networking/NetworkRequestListener;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final mHybridData:Lcom/facebook/jni/HybridData;


# direct methods
.method private constructor <init>(Lcom/facebook/jni/HybridData;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/worklets/networking/NetworkRequestListener;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final native onComplete([B)V
.end method

.method public final native onDownloadProgress(JJ)V
.end method

.method public final native onError(ILjava/lang/String;)V
.end method

.method public final native onResponse(ILjava/lang/String;[Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;)V
.end method

.method public final native onUploadProgress(JJ)V
.end method
