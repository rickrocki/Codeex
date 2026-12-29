.class public final Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private final fragmentIndex:I


# direct methods
.method public constructor <init>(I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;->fragmentIndex:I

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getFragmentIndex()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;->fragmentIndex:I

    .line 2
    .line 3
    return p0
.end method
