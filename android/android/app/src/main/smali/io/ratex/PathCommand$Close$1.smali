.class final Lio/ratex/PathCommand$Close$1;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand$Close;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ldk1;",
        "Lsy0;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/PathCommand$Close$1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lio/ratex/PathCommand$Close$1;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/PathCommand$Close$1;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/PathCommand$Close$1;->INSTANCE:Lio/ratex/PathCommand$Close$1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Ldk1;-><init>(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 12
    invoke-virtual {p0}, Lio/ratex/PathCommand$Close$1;->invoke()Lrj1;

    move-result-object p0

    return-object p0
.end method

.method public final invoke()Lrj1;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lrj1;"
        }
    .end annotation

    .line 1
    new-instance p0, Lfx1;

    .line 2
    .line 3
    sget-object v0, Lio/ratex/PathCommand$Close;->INSTANCE:Lio/ratex/PathCommand$Close;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    new-array v1, v1, [Ljava/lang/annotation/Annotation;

    .line 7
    .line 8
    invoke-direct {p0, v0, v1}, Lfx1;-><init>(Lio/ratex/PathCommand$Close;[Ljava/lang/annotation/Annotation;)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method
