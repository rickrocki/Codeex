.class public final Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;
.super Lte2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;
    }
.end annotation


# instance fields
.field private final isIncrement:Z

.field private final mTaskId:Ljava/lang/String;

.field private final originalBody:Lte2;

.field private final rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Z)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->mTaskId:Ljava/lang/String;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->originalBody:Lte2;

    .line 15
    .line 16
    iput-boolean p4, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->isIncrement:Z

    .line 17
    .line 18
    return-void
.end method

.method public static final synthetic access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->mTaskId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getRctContext$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$isIncrement$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->isIncrement:Z

    .line 2
    .line 3
    return p0
.end method


# virtual methods
.method public contentLength()J
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->originalBody:Lte2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lte2;->contentLength()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    return-wide v0
.end method

.method public contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->originalBody:Lte2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lte2;->contentType()Lhq1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public source()Ltl;
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->originalBody:Lte2;

    .line 4
    .line 5
    invoke-virtual {v1}, Lte2;->source()Ltl;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-direct {v0, p0, v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;-><init>(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;Ltl;)V

    .line 10
    .line 11
    .line 12
    new-instance p0, Lfb2;

    .line 13
    .line 14
    invoke-direct {p0, v0}, Lfb2;-><init>(Lsn2;)V

    .line 15
    .line 16
    .line 17
    return-object p0
.end method
