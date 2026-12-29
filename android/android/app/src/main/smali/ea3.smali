.class public abstract Lea3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final DISPATCH_MODE_CONTINUE_ON_SUBTREE:I = 0x1

.field public static final DISPATCH_MODE_STOP:I


# instance fields
.field mDispachedInsets:Lhb3;

.field private final mDispatchMode:I


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput v0, p0, Lea3;->mDispatchMode:I

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final getDispatchMode()I
    .locals 0

    .line 1
    iget p0, p0, Lea3;->mDispatchMode:I

    .line 2
    .line 3
    return p0
.end method

.method public abstract onEnd(Lla3;)V
.end method

.method public onPrepare(Lla3;)V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract onProgress(Lhb3;Ljava/util/List;)Lhb3;
.end method

.method public abstract onStart(Lla3;Lda3;)Lda3;
.end method
