.class public Lcom/facebook/imagepipeline/memory/NativeMemoryChunkPool;
.super Lnq1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>(Lsq1;Ll32;Lm32;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lnq1;-><init>(Lsq1;Ll32;Lm32;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final a(I)Ljava/lang/Object;
    .locals 0

    .line 1
    new-instance p0, Lcom/facebook/imagepipeline/memory/NativeMemoryChunk;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/facebook/imagepipeline/memory/NativeMemoryChunk;-><init>(I)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method
