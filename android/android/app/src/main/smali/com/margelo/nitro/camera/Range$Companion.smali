.class public final Lcom/margelo/nitro/camera/Range$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/margelo/nitro/camera/Range;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method public static final synthetic a(Lcom/margelo/nitro/camera/Range$Companion;DD)Lcom/margelo/nitro/camera/Range;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/Range$Companion;->fromCpp(DD)Lcom/margelo/nitro/camera/Range;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final fromCpp(DD)Lcom/margelo/nitro/camera/Range;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/Range;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/Range;-><init>(DD)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method
