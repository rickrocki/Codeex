.class public Lcom/reactnativecommunity/webview/RNCWebView$ProgressChangedFilter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/reactnativecommunity/webview/RNCWebView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0xc
    name = "ProgressChangedFilter"
.end annotation


# instance fields
.field private waitingForCommandLoadUrl:Z


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lcom/reactnativecommunity/webview/RNCWebView$ProgressChangedFilter;->waitingForCommandLoadUrl:Z

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public isWaitingForCommandLoadUrl()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/reactnativecommunity/webview/RNCWebView$ProgressChangedFilter;->waitingForCommandLoadUrl:Z

    .line 2
    .line 3
    return p0
.end method

.method public setWaitingForCommandLoadUrl(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/reactnativecommunity/webview/RNCWebView$ProgressChangedFilter;->waitingForCommandLoadUrl:Z

    .line 2
    .line 3
    return-void
.end method
