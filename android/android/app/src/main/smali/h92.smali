.class public final synthetic Lh92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/Callback;


# instance fields
.field public final synthetic W:Lcom/facebook/react/ReactActivityDelegate;

.field public final synthetic X:I

.field public final synthetic Y:[Ljava/lang/String;

.field public final synthetic Z:[I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/ReactActivityDelegate;I[Ljava/lang/String;[I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh92;->W:Lcom/facebook/react/ReactActivityDelegate;

    .line 5
    .line 6
    iput p2, p0, Lh92;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Lh92;->Y:[Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Lh92;->Z:[I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke([Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lh92;->Y:[Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lh92;->Z:[I

    .line 4
    .line 5
    iget-object v2, p0, Lh92;->W:Lcom/facebook/react/ReactActivityDelegate;

    .line 6
    .line 7
    iget p0, p0, Lh92;->X:I

    .line 8
    .line 9
    invoke-static {v2, p0, v0, v1, p1}, Lcom/facebook/react/ReactActivityDelegate;->a(Lcom/facebook/react/ReactActivityDelegate;I[Ljava/lang/String;[I[Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
