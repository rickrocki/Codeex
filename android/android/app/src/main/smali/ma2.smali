.class public final synthetic Lma2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Ljava/lang/String;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:J

.field public final synthetic Z:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;JLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lma2;->W:Ljava/lang/String;

    .line 5
    .line 6
    iput-object p2, p0, Lma2;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-wide p3, p0, Lma2;->Y:J

    .line 9
    .line 10
    iput-object p5, p0, Lma2;->Z:Lcom/facebook/react/bridge/Promise;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-wide v0, p0, Lma2;->Y:J

    .line 2
    .line 3
    iget-object v2, p0, Lma2;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v3, p0, Lma2;->W:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lma2;->X:Ljava/lang/String;

    .line 8
    .line 9
    invoke-static {v3, p0, v0, v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->k(Ljava/lang/String;Ljava/lang/String;JLcom/facebook/react/bridge/Promise;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
